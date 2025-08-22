"use client";
import React, { useState } from 'react';
import { Stack, styled, IconButton, Menu, MenuItem } from '@mui/material';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import { MoreVert, DeleteOutline } from '@mui/icons-material';
import axios from 'axios';
import { BASE_URL, TEMP_TOKEN } from '@/utils/constants';

const CustomListItemButton = styled(ListItemButton)(() => ({
    'svg': {
        fontSize: '20px !important',
    },
    'span': {
        fontSize: '16px !important',
    },
    fontSize: '15px',
    color: '#7885A6',
    borderRadius: '8px',
    '&:hover': {
        backgroundColor: '#181B25',
        color: '#DFDDE1',
    }
}));
const CustomListItem = styled(ListItem)(() => ({
    marginBottom: '8px',
    "&:not(:hover)": {
        ".MuiListItemSecondaryAction-root": {
            display: 'none',
        }
    },
    "&.active-menu": {
        ".MuiListItemSecondaryAction-root": {
            display: 'block',
        },
    },
    "&:hover, &.active": {
        ".MuiButtonBase-root": {
            backgroundColor: '#181B25',
            color: '#DFDDE1',
        }
    }
}));

const CustomList = ({ chats, openNewChat, getAllChats, setChat, activeChat, setActiveChat }: any) => {
    const [selectedEl, setSelectedEl] = useState<any>(null);

    const getSingleChat = async (id: string) => {
        setChat([]);

        setActiveChat(id);
        const { data } = await axios.get(`${BASE_URL}/chats/getSingleChat/${id}`, {
            headers: {
                Authorization: TEMP_TOKEN
            }
        });
        if (data?.data) {
            openNewChat(data?.data?.chat);
        }
    }

    const deleteChatHandler = async () => {
        await axios.post(`${BASE_URL}/chats/deleteChat`, { id: selectedEl?.id }, {
            headers: {
                Authorization: TEMP_TOKEN
            }
        })

        setSelectedEl(null);
        openNewChat();
        await getAllChats();
    }

    const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>, id: any) => {
        event?.stopPropagation();
        setSelectedEl({ id: id, event: event.currentTarget });
    }

    return (
        <Stack sx={{ pr: 2 }}>
            <Menu
                anchorEl={selectedEl?.event}
                open={Boolean(selectedEl?.event)}
                onClose={() => setSelectedEl(null)}
            >
                <MenuItem onClick={() => deleteChatHandler()} sx={{ minWidth: '160px', ".MuiButtonBase-root": { alignItems: 'center' }, color: 'error.main' }}>
                    <ListItemIcon sx={{ fontSize: 18, minWidth: '24px !important', mt: '-3px !important', color: 'error.main' }}>
                        <DeleteOutline fontSize="inherit" />
                    </ListItemIcon>
                    <ListItemText sx={{ "span": { fontSize: '16px !important', } }}>Delete</ListItemText>
                </MenuItem>
            </Menu>
            <List>
                {chats?.map((item: any, i: number) => (
                    <CustomListItem key={i}
                        className={`${activeChat == item?._id ? 'active' : ''} ${selectedEl?.id == item?._id ? 'active-menu' : ''}`}
                        disablePadding
                        secondaryAction={
                            <IconButton edge="end" onClick={(e) => handleMenuClick(e, item?._id)}>
                                <MoreVert sx={{ fontSize: 20 }} />
                            </IconButton>
                        }
                        onClick={() => getSingleChat(item?._id)}
                    >
                        <CustomListItemButton>
                            <ListItemText
                                primary={item?.name}
                                sx={{
                                    ".MuiListItemText-primary": {
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                        width: '100%',
                                    }
                                }}
                            />
                        </CustomListItemButton>
                    </CustomListItem>
                ))}
            </List>
        </Stack>
    )
}

export default CustomList
