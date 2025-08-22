"use client";
import { useEffect, useState } from "react";
import { Box, Button, Grid, Modal, Typography, InputAdornment,IconButton } from "@mui/material";
import Footer from "../../components/MainLayout/Footer";
import { Form } from "antd";
import { CustomTextField } from "./styles";
import { getMeetingPlatform } from "@/utils/methods";
import { addRecallAiMeeting } from "@/utils/http";
import { ToastContainer, toast } from "react-toastify";
import { TOASTCONFIGURATION } from "@/utils/constants";
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import InfoIcon from '@mui/icons-material/Info';
import CloseIcon from '@mui/icons-material/Close';

type FieldType = {
    link?: string;
};

const InviteBot = ({ openInviteBot, closeModal }: any) => {

    const finishHandler = async (values: any) => {
        console.log(values.link)
        const platform = getMeetingPlatform(values.link);
        if (platform) {
            const { data, error } = await addRecallAiMeeting({
                meetingLink: values.link,
                meetingPlatform: platform,
                time: new Date().toString(),
            }) as unknown as any;
            if (data) {
                toast.success("Bot will be joining meeting in a few seconds", TOASTCONFIGURATION);
                closeModal()

            } else if (error) {
                toast.error(error || "Error in joining bot", TOASTCONFIGURATION);
            }
        } else {
            toast.error("This meeting link is not supported", TOASTCONFIGURATION);

        }
    };


    return (
        <>
            <Modal
                open={openInviteBot}
                onClose={closeModal}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(5px)',
                }}
            >
                <Box
                    sx={{
                        bgcolor: '#0E1016',
                        borderRadius: 2,
                        boxShadow: 24,
                        p: 2,
                        width: '90%',
                        maxWidth: 550,
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <InfoIcon fontSize="small" sx={{ color: "#5D22FE", mr: 1 }} />
                            <Typography
                                variant="h5"
                                sx={{
                                    color: "#DAFDFF",
                                    fontSize: '20px',
                                    fontWeight: 400,
                                    textAlign: 'left',
                                }}
                            >
                                Invite bot in meetings
                            </Typography>
                        </Box>
                        <IconButton onClick={closeModal} aria-label="close">
                            <CloseIcon fontSize="small" sx={{ color: "#DAFDFF" }} />
                        </IconButton>
                    </Box>
                    <Form
                        name="basic"
                        onFinish={finishHandler}
                        autoComplete="off"
                        requiredMark={false}
                        layout={'vertical'}
                        style={{ width: '100%' }}
                    >
                        <Grid container spacing={1}>
                            <Grid item xs={12}>
                                <Form.Item<FieldType>
                                    label={<span style={{ color: '#6D7894' }}>Add Meeting Link</span>}
                                    name={'link'}
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Please input meeting link'
                                        }
                                    ]}
                                >
                                    <CustomTextField
                                        fullWidth
                                        variant="outlined"
                                        placeholder="Enter your meeting link here"
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start">
                                                <InsertLinkIcon fontSize="small" sx={{ color: "#5D22FE" }} />
                                            </InputAdornment>
                                        }}
                                    />
                                </Form.Item>
                            </Grid>
                            <Grid item xs={12} display="flex" justifyContent="flex-end">
                                <Button
                                    variant="contained"
                                    type="submit"
                                    sx={{
                                        height: 48,
                                        backgroundColor: "#5D22FE",
                                        color: "#DAFDFF",
                                        fontSize: "20px",
                                        fontWeight: "400",
                                    }}
                                >
                                    Continue
                                </Button>
                            </Grid>
                        </Grid>
                    </Form>
                </Box>
            </Modal>
        </>
    );
};

export default InviteBot;
