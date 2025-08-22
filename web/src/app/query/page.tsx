"use client"
import React from 'react';
import { Stack, Box } from '@mui/material';
import TranscriptQuery from '@/components/QueryTranscript';
import { useRouter } from 'next/navigation';

const ChatBot = () => {
    const router = useRouter();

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
                    sx={{ cursor: "pointer" }}
                    onClick={() => router.push('/dashboard')}
                     component={'img'}
                    src={'/main-logo.png'}
                    alt='BiltzDay.ai'
                    width={'130px'}
                />
            </Stack>
            <Stack direction={'row'} sx={{ flexGrow: 1 }}>
                <TranscriptQuery />
            </Stack>
        </Stack>
    )
}

export default ChatBot
