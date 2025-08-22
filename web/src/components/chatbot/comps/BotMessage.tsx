import React from 'react';
import { Stack, Box, Avatar } from '@mui/material';
import { BotIcon } from '../../../icons/BotIcon';

interface Props {
    message: string;
}

const BotMessage = ({ message }: Props) => {
    return (
        <Stack direction={'row'} gap={1} alignItems={'flex-start'} width={'100%'}>
            <Avatar
                sx={{
                    width: 32,
                    height: 32,
                    backgroundColor: '#000',
                }}
            >
                <BotIcon sx={{ fontSize: 32 }} />
            </Avatar>
            <Box
                fontSize={16}
                flexGrow={1}
                sx={{
                    bgcolor: '#0E1016',
                    borderRadius: 3,
                    px: 3,
                    py: 2,
                    maxWidth: '80%'
                }}
                dangerouslySetInnerHTML={{ __html: message }}
            >
            </Box>
        </Stack>
    )
}

export default BotMessage
