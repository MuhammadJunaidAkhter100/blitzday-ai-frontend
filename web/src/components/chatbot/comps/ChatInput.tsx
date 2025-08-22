"use client"
import React, { useState } from 'react';
import { Stack, InputBase, IconButton } from '@mui/material';
import { SendIcon } from '../../../icons/SendIcon';
import { CancelIcon } from '../../../icons/CancelIcon';

interface Props {
    loading: boolean
    setErrorMessage: (value: string) => void
    submitClickHandler: (msg: string) => void
}

const ChatInput = ({ submitClickHandler, setErrorMessage, loading }: Props) => {
    const [message, setMessage] = useState("");

    const messageHandler = () => {
        if (!loading && message?.trim()?.length !== 0) {
            submitClickHandler(message);
            setMessage('');
        }
    }
    return (
        <Stack
            alignItems={'center'}
            width={'100%'}
            sx={{ mt: 'auto', p: 2 }}
        >
            <Stack
                width={'100%'}
                direction={'row'}
                alignItems={'flex-start'}
                sx={{
                    bgcolor: '#1E2330',
                    borderRadius: '16px',
                    minHeight: 52,
                    maxWidth: '850px',
                }}
            >
                <InputBase
                    multiline
                    placeholder='Enter your query here..'
                    maxRows={12}
                    value={message}
                    onChange={(e) => {
                        setErrorMessage('');
                        setMessage(e.target.value)
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            messageHandler();
                        }
                    }}
                    sx={{
                        flexGrow: 1,
                        minHeight: 70,
                        padding: '24px 16px',
                        fontSize: '16px !important',
                    }}
                />
                <IconButton size='small'
                    onClick={messageHandler}
                    sx={{
                        p: 0,
                        mr: 2,
                        mt: 2,
                    }}
                    disabled={loading}
                >
                    {true ? <SendIcon /> : <CancelIcon />}
                </IconButton>
            </Stack>
        </Stack>
    )
}

export default ChatInput
