import axios from 'axios';
import { CONSTANTS } from './constants';

const BASE_URL = CONSTANTS.SERVER_BASE_URL;

export const getInstance = (
  Authorization: any,
  contentType: any,
  responseType: any,
) => {
  return axios.create({
    baseURL: BASE_URL,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': contentType,
      ...(Authorization ? { Authorization } : {}),
    },
    ...(responseType ? { responseType } : {}),
  });
};

const handleResponse = ({ data }: any) => {
  if (data) {
    return { code: 200, data: data?.data, message: data.message };
  }
};

const handleErrorResponse = ({ request, response, message }: any) => {
  if (response) {
    if (response?.data?.error?.message === 'Not authenticated.') {
      localStorage.clear();
      // @ts-ignore
      window.location = '/login'
    }

    return {
      code: response.status,
      error:
        response.data?.error?.message ||
        response.statusText ||
        response.message,
    };
  } else if (request) {
    return { code: 500, error: 'Unable to send request. Try again later!' };
  } else {
    return { code: 500, error: message };
  }
};

const sendPostRequest = async (
  url: string,
  data: any,
  contentType?: string,
  token?: string,
) => {
  try {
    const res = await getInstance(
      token || localStorage.getItem('token'),
      contentType,
      null,
    ).post(url, data);
    return handleResponse(res);
  } catch (error) {
    return handleErrorResponse(error);
  }
};

const sendGetRequest = async (url: string, contentType?: string) => {
  try {
    const res = await getInstance(
      localStorage.getItem('token'),
      contentType,
      null,
    ).get(url);
    return handleResponse(res);
  } catch (error) {
    return handleErrorResponse(error);
  }
};

export const signUpHandler = async (data: any) => {
  return await sendPostRequest('/users/signup', data);
};

export const loginHandler = async (data: any) => {
  return await sendPostRequest('/users/login', data);
};

export const addRecallAiMeeting = async (data: any) => {
  return await sendPostRequest('/recall/addRecallAiMeeting', data);
};

export const getAllRecallMeetings = async () => {
  return await sendGetRequest('/recall/getAllMeetings');
};

export const getSingleRecallMeetings = async (id: string) => {
  return await sendGetRequest(`/recall/getSingleMeeting/${id}`);
};

export const getTranscriptQuery = async (data: any) => {
  return await sendPostRequest(`/langchain/getAnswersFromTranscripts`, data);
};

export const getSentencesFromTranscripts = async (data: any) => {
  return await sendPostRequest(`/langchain/getSentencesFromTranscripts`, data);
};

export const getCurrentUser = async () => {
  return await sendGetRequest('/users/getCurrentUser');
};

export const addTracker = async (data: any) => {
  return await sendPostRequest('/tracker/addTracker', data);
};

export const getAllTagDetails = async () => {
  return await sendGetRequest('/tracker/getAllTrackers');
};

export const getTrackerSearchResults = async (id: any) => {
  return await sendGetRequest(`/langchain/getTrackerResultsFromTranscripts/${id}`);
};



