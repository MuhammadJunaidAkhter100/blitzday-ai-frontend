"use client"
import React, { useEffect, useState } from 'react';
import { Stack, Box } from '@mui/material';

import Sidebar from '../../components/chatbot/Sidebar';
import ChatArea from '../../components/chatbot/ChatArea';
import axios from 'axios';
import { BASE_URL, TEMP_TOKEN } from '@/utils/constants';

const ChatBot = () => {
    const [selectedChatId, setSelectedChatId] = useState(null);
    const [chat, setChat] = useState<any>([]);
    const [userChats, setUserChats] = useState([]);

    useEffect(() => {
        getAllChats();
    }, [])

    const saveChatHandler = async (msgs: any) => {
        if (msgs?.length > 0) {
            const { data } = await axios.post(`${BASE_URL}/chats/saveChat`, {
                id: selectedChatId || undefined,
                name: msgs[0]?.msg,
                details: JSON.stringify(msgs || [])
            }, {
                headers: {
                    Authorization: TEMP_TOKEN
                }
            })

            if (data?.data?.chat?._id) setSelectedChatId(data?.data?.chat?._id);
            if (msgs?.length === 2) getAllChats();
        }
    }

    const getAllChats = async () => {
        const { data } = await axios.get(`${BASE_URL}/chats/getAllChats`, {
            headers: {
                Authorization: TEMP_TOKEN
            }
        })

        if (data?.data) {
            const { chats } = data?.data;
            setUserChats(chats);
        }
    }

    const openNewChat = async (savedChat?: any) => {
        if (savedChat) {
            const previousChats = JSON.parse(savedChat?.details || "[]");
            setSelectedChatId(savedChat?._id);
            setChat(previousChats);
        } else {
            setSelectedChatId(null);
            setChat([]);
        }
    }

    return (
        <Stack sx={{ height: '100svh', fontSize: 16 }}>
            <Stack
                direction={'row'}
                alignItems={"center"}
                width={'100%'}
                sx={{
                    p: 2,
                    height: 100,
                    borderBottom: 1,
                    borderColor: 'divider',
                }}
            >
                <Box
                    component={'img'}
                    src='/chatbot-logo.svg'
                    alt="chatbot logo"
                />
            </Stack>
            <Stack direction={'row'} sx={{ flexGrow: 1 }}>
                <Sidebar openNewChat={openNewChat} getAllChats={getAllChats} userChats={userChats} setChat={setChat} />
                <ChatArea chat={chat} setChat={setChat} saveChatHandler={saveChatHandler} />
            </Stack>
        </Stack>
    )
}

export default ChatBot
