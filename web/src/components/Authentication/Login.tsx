'use client';
import { Form } from 'antd';
import React, { useState } from 'react';
import { Box, Grid, Button, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { CustomTextField } from './styles';
import { loginHandler } from '@/utils/http';
import { ToastContainer, toast } from 'react-toastify';
import { TOASTCONFIGURATION } from '@/utils/constants';
import CircularProgress from '@mui/material/CircularProgress';

type FieldType = {
  username_or_email?: string;
  password?: string;
};

const Login = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const onFinish = async (values: any) => {
    setLoading(true);
    const { data, error } = (await loginHandler({
      email: values?.username_or_email,
      password: values?.password,
    })) as unknown as {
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
      toast.error(error || 'Error in log in', TOASTCONFIGURATION);
    }
  };

  return (
    <>
      <Box textAlign={'center'} sx={{ margin: '30px 0px' }}>
        <Typography
          sx={{ color: '#DAFDFF', fontSize: '28px', fontWeight: '700' }}
        >
          Welcome,
        </Typography>
        <p style={{ color: '#7A8D8E', fontSize: '18px', fontWeight: '500' }}>
          Sign in to continue!
        </p>
      </Box>
      {/* Login form */}
      <Form
        name="basic"
        onFinish={onFinish}
        autoComplete="off"
        requiredMark={false}
        layout={'vertical'}
        style={{ width: '100%' }}
      >
        <Grid container>
          <Grid item xs={12} sx={{ margin: '0px' }}>
            <Form.Item
              style={{ marginBottom: '12px' }}
              name={'username_or_email'}
              rules={[
                {
                  required: true,
                  message: 'Please input your email or username!',
                },
              ]}
            >
              <CustomTextField
                fullWidth
                variant="outlined"
                placeholder="Your email or username"
              />
            </Form.Item>
          </Grid>
          <Grid item xs={12}>
            <Form.Item
              style={{ marginBottom: '12px' }}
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
          {/* <Box
                        onClick={() => router.push("/")}
                        sx={{ width:"100%", display: 'flex', gap: 2, justifyContent: 'flex-end', cursor: 'pointer', mb:1 }}
                    >
                        <span style={{ fontSize: 14, color: "#ffff" }}>Back to home ?</span>
                    </Box> */}
          <Grid item xs={12}>
            <Button
              variant="contained"
              type="submit"
              fullWidth
              size="small"
              sx={{
                height: 40,
                marginBottom: '10px',
                backgroundColor: '#FFCF52',
                color: '#1F2128',
                fontSize: '14px !important',
                fontWeight: '700',
                '& .MuiButton-label': {
                  fontSize: '14px !important',
                },
              }}
            >
              {loading ? <CircularProgress /> : 'Continue'}
            </Button>
          </Grid>
        </Grid>
      </Form>
    </>
  );
};

export default Login;
