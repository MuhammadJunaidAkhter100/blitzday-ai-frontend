"use client"
import React from 'react';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CloseIcon from '@mui/icons-material/Close';
import IconButton from '@mui/material/IconButton';
import { useRouter, usePathname } from 'next/navigation';

const ChatBot = () => {
    const router = useRouter();
    const pathname = usePathname();
    const hideLayout = ['/chat', '/documents']
    const hide = hideLayout.includes(pathname);

    const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleAskClick = () => {
        setAnchorEl(null);
        router.push('/chat');
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'simple-popover' : undefined;


    if (hide) {
        return null
    }

    return (
        <>
            <Box
                component={'button'}
                onClick={handleClick}
                sx={{
                    background: 'transparent',
                    border: 'none',
                    position: 'fixed',
                    padding: 0,
                    margin: 0,
                    bottom: 24,
                    right: 18,
                    cursor: 'pointer'
                }}
            >
                <Box
                    onClick={() => router.replace('/')}
                    component={'img'}
                    src='/chatbot-icon.svg'
                    alt="chatbot"
                    sx={{
                        width: 'auto',
                        height: '72px',
                    }}
                />
            </Box>
            <Popover
                id={id}
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                disableScrollLock
                slotProps={{
                    paper: {
                        sx: {
                            bgcolor: '#fff',
                            color: '#1D1F2C',
                            borderRadius: '16px',
                            transform: 'translateX(-16px) !important',
                            p: 3,
                            width: 330,
                        }
                    }
                }}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
            >
                <Stack sx={{ fontFamily: 'Public Sans' }}>
                    <Stack direction={'row'} gap={1} alignItems={'center'} justifyContent={'space-between'}>
                        <Typography
                            sx={{
                                color: '#1D1F2C',
                                fontSize: '18px !important',
                                fontWeight: 700,
                                whiteSpace: 'nowrap'
                            }}
                        >
                            Don’t know where to start?
                        </Typography>
                        <IconButton size='small' onClick={handleClose}>
                            <CloseIcon fontSize='inherit' sx={{ color: '#777980' }} />
                        </IconButton>
                    </Stack>
                    <Typography
                        sx={{
                            color: '#777980',
                            fontSize: '14px !important',
                            fontWeight: 500,
                        }}
                    >
                        Let  Chatbot guide you Manage Meeting Transcripts and more...
                    </Typography>
                    <Button
                        variant='contained'
                        fullWidth
                        sx={{ fontSize: '16px !important', fontWeight: 700, borderRadius: '8px', mt: 2.5 }}
                        onClick={handleAskClick}
                    >
                        Ask Chatbot
                    </Button>
                </Stack>
            </Popover>
        </>
    )
}

export default ChatBot
