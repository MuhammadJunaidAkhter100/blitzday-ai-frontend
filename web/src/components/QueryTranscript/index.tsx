"use client"
import React, { useState } from 'react';
import { Stack } from '@mui/material';
import ChatInput from '../chatbot/comps/ChatInput';
import MessageLoading from '../chatbot/comps/MessageLoading';
import BotMessage from '../chatbot/comps/BotMessage';
import UserMessage from '../chatbot/comps/UserMessage';
import { getTranscriptQuery } from '@/utils/http';

const TranscriptQuery = ({ }) => {
    const [chat, setChat] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const submitClickHandler = async (userMsg: string) => {
        const updatedChats: any = [...chat, {
            type: 'user',
            msg: userMsg
        }]

        setChat(updatedChats);
        await getQueryResponse(userMsg, updatedChats);
    }

    const getQueryResponse = async (phrase: string, chats: any = []) => {
        setLoading(true);

        const { data } = await getTranscriptQuery({
            question: phrase
        }) as unknown as any

        if (data) {
            const updatedChat: any = [...chats, {
                type: 'bot',
                msg: data?.answer || '-'
            }];

            setChat(updatedChat);
        }

        setLoading(false);
    }

    return (
        <Stack
            flexGrow={1}
        >
            <Stack
                flexGrow={1}
                width={'100%'}
                //ref={scrollContainer}
                sx={{
                    height: 0,
                    overflow: 'auto',
                    scrollbarWidth: 'thin',
                    scrollbarColor: 'hsla(0, 0%, 45%, .4) transparent',
                    scrollbarGutter: 'stable',
                }}
            >
                <Stack gap={2} width={'100%'} maxWidth={920} marginInline={'auto'} marginTop={'auto'}>
                    {chat?.map((item: any, index: number) => {
                        return item.type === 'user' ? <UserMessage
                            key={index}
                            src={''}
                            name={item.type}
                            message={item.msg}
                        /> :
                            <BotMessage
                                key={index}
                                message={item.msg}
                            />
                    })}
                    {errorMessage && !loading && <BotMessage
                        message={errorMessage}
                    />}
                    {loading && <MessageLoading />}

                </Stack>
            </Stack>
            <ChatInput submitClickHandler={submitClickHandler} loading={loading} setErrorMessage={setErrorMessage} />
        </Stack>

    )
}

export default TranscriptQuery;
