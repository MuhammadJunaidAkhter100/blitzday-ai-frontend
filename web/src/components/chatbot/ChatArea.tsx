"use client"
import React, { useEffect, useState, useRef } from 'react';
import { Stack } from '@mui/material';
import ChatInput from './comps/ChatInput';
import MessageLoading from './comps/MessageLoading';
import BotMessage from './comps/BotMessage';
import UserMessage from './comps/UserMessage';
import { BASE_URL, TEMP_TOKEN } from '@/utils/constants';

const ChatArea = ({ chat, setChat, saveChatHandler }: any) => {
    const scrollContainer = useRef<HTMLDivElement | null>(null);
    const [incompleteMessage, setIncompleteMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState<boolean>(false);

    const submitClickHandler = async (userMsg: string) => {
        const updatedChats = [...chat, {
            type: 'user',
            msg: userMsg
        }]
        setChat(updatedChats);
        await getEmailTemplate(userMsg, updatedChats);
    }

    const getEmailTemplate = async (phrase: string, chats: any = []) => {
        setLoading(true);
        let msg: string = '';

        const response: any = await fetch(
            `${BASE_URL}/langchain/getSalesPitch`,
            {
                method: 'POST',
                body: JSON.stringify({
                    phrase
                }),
                headers: {
                    Authorization: TEMP_TOKEN,
                    'Content-Type': 'application/json',
                },
            }
        )
        if (!response?.ok) {
            setErrorMessage("An error occured! please try again later");
            setLoading(false);
            return;
        }

        const reader = response.body
            .pipeThrough(new TextDecoderStream())
            .getReader()
        while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            msg = msg + value;
            setIncompleteMessage((prev) => prev + value);
        }

        const updatedChat = [...chats, {
            type: 'bot',
            msg: msg || ''
        }];

        setChat(updatedChat);
        saveChatHandler(updatedChat);
        setIncompleteMessage('');
        setLoading(false);
    }

    useEffect(() => {
        if (scrollContainer?.current !== null) {
            scrollContainer.current!.scrollTop = scrollContainer.current.scrollHeight
        }
    }, [chat?.length]);

    return (
        <Stack
            flexGrow={1}
        >
            <Stack
                flexGrow={1}
                width={'100%'}
                ref={scrollContainer}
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
                    {incompleteMessage && loading && <BotMessage
                        message={incompleteMessage}
                    />}
                    {errorMessage && !loading && <BotMessage
                        message={errorMessage}
                    />}
                    {loading && !incompleteMessage && <MessageLoading />}

                </Stack>
            </Stack>
            <ChatInput submitClickHandler={submitClickHandler} loading={loading} setErrorMessage={setErrorMessage} />
        </Stack>

    )
}

export default ChatArea
