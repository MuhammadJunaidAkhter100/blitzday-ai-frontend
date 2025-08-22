'use client';
import { Box, Grid, Button, Typography, CircularProgress } from '@mui/material';
import { Form } from 'antd';
import React, { useState } from 'react';

import { CustomTextField } from './styles';
import { signUpHandler } from '../../utils/http';
import { ToastContainer, toast } from 'react-toastify';
import { TOASTCONFIGURATION } from '../../utils/constants';

import { useRouter } from 'next/navigation';

const Signup = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);

    const { data, error } = (await signUpHandler(values)) as unknown as {
      data: { token: string; name: string; role: string };
      error: string;
    };
    setLoading(false);
    if (data) {
      localStorage.setItem('role', data.role);
      localStorage.setItem('name', data.name);
      localStorage.setItem('token', data.token);
      router.push('/dashboard');
    } else if (error) {
      toast.error(error || 'Error in signing up', TOASTCONFIGURATION);
    }
  };

  return (
    <>
      <Box textAlign={'center'} sx={{ margin: '30px 0px' }}>
        <Typography
          sx={{ color: '#DAFDFF', fontSize: '28px', fontWeight: '700' }}
        >
          Create Account
        </Typography>
        <p style={{ color: '#7A8D8E', fontSize: '18px', fontWeight: '500' }}>
          Sign up to get started!
        </p>
      </Box>
      <Form
        name="basic"
        onFinish={onFinish}
        autoComplete="off"
        requiredMark={false}
        layout="vertical"
        style={{ width: '100%' }}
      >
        <Grid container>
          <Grid item xs={12}>
            <Form.Item
              style={{ marginBottom: '8px' }}
              name="email"
              rules={[
                {
                  required: true,
                  message: 'Please input your email!',
                },
                {
                  type: 'email',
                  message: 'Please provide valid email!',
                },
              ]}
            >
              <CustomTextField
                fullWidth
                variant="outlined"
                placeholder="Your email"

              />
            </Form.Item>
          </Grid>
          <Grid item xs={12}>
            <Form.Item
              style={{ marginBottom: '8px' }}
              name="name"
              rules={[
                {
                  required: true,
                  message: 'Please input your name!',
                },
              ]}
            >
              <CustomTextField
                fullWidth
                variant="outlined"
                placeholder="Your name"

              />
            </Form.Item>
          </Grid>
          <Grid item xs={12}>
            <Form.Item
              style={{ marginBottom: '8px' }}
              name="password"
              rules={[
                {
                  required: true,
                  message: 'Please input your password!',
                },
              ]}
            >
              <CustomTextField
                type="password"
                fullWidth
                variant="outlined"
                placeholder="Your password"

              />
            </Form.Item>
          </Grid>
          <Grid item xs={12}>
            <Form.Item
              style={{ marginBottom: '8px' }}
              name="confirm_password"
              dependencies={['password']}
              hasFeedback
              rules={[
                {
                  required: true,
                  message: 'Please input your confirm password!',
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error(`Password and confirm password doesn't match!`)
                    );
                  },
                }),
              ]}
            >
              <CustomTextField
                type="password"
                fullWidth
                variant="outlined"
                placeholder="Re-enter password"

              />
            </Form.Item>
          </Grid>
          <Grid item xs={12}>
            <Button
              variant="contained"
              type="submit"
              fullWidth
              size="small"
              sx={{
                height: 40,
                marginBottom: '10px',
                color: '#fff',
                fontSize: '14px !important',
                fontWeight: '700',
                '& .MuiButton-label': {
                  fontSize: '14px !important',
                },
              }}
            >
              {loading ? <CircularProgress /> : 'Sign up'}
            </Button>
          </Grid>
        </Grid>
      </Form>
    </>
  );
};

export default Signup;
