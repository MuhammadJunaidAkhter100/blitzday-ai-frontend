import React from 'react';
import { Stack, CircularProgress } from '@mui/material';

const MessageLoading = () => {
    return (
        <Stack
            direction={'row'}
            fontSize={16}
            gap={1.5}
            alignItems={'center'}
            sx={{
                bgcolor: '#0E1016',
                width: 'fit-content',
                borderRadius: 7,
                px: 3,
                py: 2,
                ml: '40px',
            }}
        >
            <CircularProgress size={15} /> Loading...
        </Stack>
    )
}

export default MessageLoading
