"use client";
import { useState } from 'react';
import { Form, Input } from 'antd';
import { Grid, Box, TextField, styled } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';

const CustomTextField = styled(TextField)(({ theme }) => ({
    height: '48px',
    'fieldset': {
        height: '48px',
        top: 0,
        borderColor: '#181A1F',
        'legend': {
            display: 'none',
        }
    },
    '.MuiInputBase-root': {
        height: '48px',
        'input': {
            height: '100%',
        },
        backgroundColor: '#181A1F',
        fontSize: '14px',
        '&:hover': {
            'fieldset': {
                borderColor: '#1A1E28',
            }
        },
        '&.Mui-focused': {
            'fieldset': {
                borderColor: theme.palette.primary.main,
            }
        }
    }
}));

const endpoint = 'http://ec2-18-223-159-1.us-east-2.compute.amazonaws.com:8080/api/meeting/scheduleDemo/';

const ScheduleForm: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            await axios.post(endpoint, values);
            form.resetFields();
            toast.success('Your request successfully submitted.', {
                style: {
                    background: '#0b0b0b',
                    color: '#fff',
                    fontSize: '16px',
                    borderRadius: '52px',
                    border: '1px solid rgba(255, 255,255, 0.2)'
                },
            });
        } catch (err) {
            toast.error('Something went wrong!', {
                style: {
                    background: '#0b0b0b',
                    color: '#fff',
                    fontSize: '16px',
                    borderRadius: '52px',
                    border: '1px solid rgba(255, 255,255, 0.2)'
                },
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{
            width: '100%',
            maxWidth: 388,
            marginInline: 'auto',
            mt: {
                xs: '24px',
                lg: '50px',
            }
        }}>
            <Form
                form={form}
                name="control-hooks"
                onFinish={onFinish}
                style={{ width: '100%', textAlign: 'left' }}
            >
                <Grid container>
                    <Grid item xs={12}>
                        <Form.Item
                            name={'email'}
                            rules={[
                                {
                                    required: true,
                                    message: 'Email is required.'
                                },
                                {
                                    type: 'email',
                                    message: 'Emial is not valid.'
                                },

                            ]}
                        >
                            <CustomTextField fullWidth placeholder="Enter your email" />
                        </Form.Item>
                    </Grid>
                    <Grid item xs={12}>
                        <Form.Item
                            name={'name'}
                            rules={[
                                {
                                    required: true,
                                    message: 'Name is required.'
                                }
                            ]}
                        >
                            <CustomTextField fullWidth placeholder="Enter your name" />
                        </Form.Item>
                    </Grid>
                    <Grid item xs={12}>
                        <Form.Item
                            name={'companyName'}
                            rules={[
                                {
                                    required: true,
                                    message: 'Company Name is required.'
                                }
                            ]}
                        >
                            <CustomTextField fullWidth placeholder="Enter your company name" />
                        </Form.Item>
                    </Grid>
                    <Grid item xs={12}>
                        <LoadingButton
                            variant="contained"
                            fullWidth
                            loading={loading}
                            type='submit'
                        >
                            Submit
                        </LoadingButton>
                    </Grid>
                </Grid>
            </Form>
            <Toaster
                position="bottom-center"
                reverseOrder={false}
            />
        </Box >
    )
}

export default ScheduleForm
