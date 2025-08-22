import { useState } from "react";
import { Stack, Box, Typography, IconButton } from "@mui/material";
import { Delete } from "@mui/icons-material";
import ConfirmationPopup from "./ConfirmationPopup";


const DocumentListView = () => {
    const [deleteConfirm, setDeleteConfirm] = useState<boolean | string>(false);

    return (
        <>
            <Stack
                direction={'row'}
                alignItems={'center'}
                gap={2}
                width={'100%'}
                sx={{
                    cursor: 'pointer',
                    p: 1,
                    border: 1,
                    borderColor: '#1C1C36',
                    borderRadius: 2,
                    backgroundColor: 'background.default',
                    transition: 'background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
                    "&:hover": {
                        backgroundColor: 'background.paper',
                    }
                }}
            >
                <Box
                    component={'img'}
                    src={'./txt-doc.svg'}
                    height={70}
                />
                <Box sx={{
                    mr: 'auto',
                    flex: 1,
                    width: 0,
                }}>
                    <Typography
                        variant="h5"
                        sx={{
                            width: '100%',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            fontSize: '20px !important'
                        }}
                    >
                        Doc Name
                    </Typography>
                    <Typography
                        variant="body1"
                        color={'text.secondary'}
                        sx={{
                            width: '100%',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            fontSize: '18px !important'
                        }}
                    >
                        Uploaded on: Feb 10, 2024
                    </Typography>
                </Box>
                <IconButton
                    sx={{
                        width: 56,
                        height: 56,
                        fontSize: 32,
                    }}
                    onClick={() => setDeleteConfirm(true)}
                >
                    <Delete fontSize="inherit" />
                </IconButton>
            </Stack>
            <ConfirmationPopup
                open={deleteConfirm}
                handleClose={() => {
                    setDeleteConfirm(false)
                }}
            />
        </>
    )
}

export default DocumentListView