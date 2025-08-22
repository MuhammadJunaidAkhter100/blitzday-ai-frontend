import React from 'react';
import { Stack, Box, Avatar } from '@mui/material';

interface Props {
    message: string;
    name: string;
    src?: string
}

const UserMessage = ({ message, name, src }: Props) => {
    return (
        <Stack direction={'row'} gap={1} alignItems={'flex-start'} width={'100%'}>
            <Box
                fontSize={16}
                flexGrow={1}
                sx={{
                    bgcolor: 'primary.main',
                    color: '#fff',
                    borderRadius: 3,
                    px: 3,
                    py: 2,
                    maxWidth: '80%',
                    ml: 'auto',
                }}
            >
                {message}
            </Box>

            <Avatar
                src={src}
                alt={name}
                sx={{
                    width: 32,
                    height: 32,
                    fontSize: 18,
                    backgroundColor: '#fff',
                    mt: 1,
                }}
            >
                {name[0]}
            </Avatar>
        </Stack>
    )
}

export default UserMessage
