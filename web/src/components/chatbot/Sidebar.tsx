"use client"
import React, { useState } from 'react';
import { Stack, Button } from '@mui/material';
import { Add } from '@mui/icons-material';
import CustomList from './comps/CustomList';

const Sidebar = ({ userChats, openNewChat, getAllChats, setChat }: any) => {
    const [activeChat, setActiveChat] = useState<any>(null);

    return (
        <Stack
            flexGrow={1}
            sx={{
                maxWidth: 370,
                borderRight: 1,
                borderColor: 'divider',
                bgcolor: '#0E1016',
                py: 2,
                pl: 2,
            }}
        >
            <Button
                variant='text'
                startIcon={<Add fontSize='small' sx={{ fontSize: 20 }} />}
                size='small'
                sx={{
                    fontSize: '14px !important',
                    justifyContent: 'flex-start',
                    mr: 2,
                    mt: 5,
                    mb: 2,
                }}
                onClick={() => {
                    setActiveChat(null)
                    openNewChat()
                }}
            >
                <span style={{ marginTop: 2 }}>New Chat</span>
            </Button>

            <Stack
                flexGrow={1}
                sx={{
                    height: 0,
                    overflow: 'auto',
                    scrollbarWidth: 'thin',
                    scrollbarColor: 'hsla(0, 0%, 45%, .4) transparent',
                    scrollbarGutter: 'stable',
                }}
            >
                <CustomList
                    chats={userChats}
                    openNewChat={openNewChat}
                    getAllChats={getAllChats}
                    setChat={setChat}
                    activeChat={activeChat}
                    setActiveChat={setActiveChat}
                />
            </Stack>
            {/* <Stack
                width={'100%'}
                gap={2}
                sx={{
                    pr: 2,
                }}
            >
                <Button
                    variant='text'
                    startIcon={<Document fontSize='inherit' />}
                    size='small'
                    sx={{
                        fontSize: '16px !important',
                        justifyContent: 'flex-start',
                        bgcolor: '#181B25',
                    }}
                    onClick={() => router.push('/documents')}
                >
                    My Documents
                </Button>
                <Button
                    variant='contained'
                    fullWidth
                    sx={{ fontSize: '16px !important', borderRadius: '8px' }}
                    startIcon={<Document fontSize='inherit' />}
                >
                    Upload Document
                </Button>
            </Stack> */}
        </Stack>
    )
}

export default Sidebar
