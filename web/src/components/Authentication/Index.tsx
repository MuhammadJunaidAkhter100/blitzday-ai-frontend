'use client';
import { useState } from 'react';
import {
  Box,
  Stack,
  Button,
  IconButton,
  Card,
  Grid,
  CardHeader,
} from '@mui/material';

import Login from './Login';
import Signup from './Signup';
import { ArrowBack } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { ToastContainer } from 'react-toastify';

const Index = () => {
  const router = useRouter();

  const [isReady, setIsReady] = useState(true);

  const [active, setActive] = useState('login');
  const [activeEmail, setActiveEmail] = useState(null);
  const [authorizeToken, setAuthorizeToken] = useState(null);

  const buttonStyles = {
    color: '#fff',
    width:"60%",
    // fontFamily: 'Inter',
    fontSize: '14px !important', // Enforce font size
    fontWeight: '700',
    '& .MuiButton-label': {
      fontSize: '14px !important',
    },
  };

  const containerStyles = {
    bgcolor: '#181A1F',
    borderRadius: 1.8,
    padding: '10px',
    marginTop: '10px',
  };

  return (
    <>
      {/* <ToastContainer /> */}
      {isReady && (
        // <>
        //   <Box
        //     sx={{
        //       display: 'flex',
        //       justifyContent: 'center',
        //       alignItems: 'center',
        //       height: '100vh',
        //     }}
        //   >
        //     <Box
        //       sx={{
        //         background: 'linear-gradient(180deg, #07080F 0%, #0F1116 100%)',
        //         width: '100%',
        //         maxWidth: '400px',
        //         borderRadius: '16px',
        //       }}
        //     >
        //       <Box sx={{ backgroundColor: '#0D0D1A' }}>
        //         <Box
        //           component={'img'}
        //           src={'/main-logo.png'}
        //           alt="BiltzDay.ai"
        //           height={25}
        //           sx={{ marginTop: '10px', marginLeft: '17px', borderRadius:"16px 3px" }}
        //         />
        //       </Box>
        //       <Box
        //         sx={{
        //           borderRadius: '16px',
        //           // mt: 2,
        //           // mb: 2,
        //         }}
        //       ></Box>
        //       <Stack spacing={1}>
        //         {/* Form switch */}
        //         {active === 'signup' || active === 'login' ? (
        //           <Stack
        //             direction={'row'}
        //             flexWrap={'nowrap'}
        //             sx={{
        //               bgcolor: '#181A1F',
        //               borderRadius: 1.8,
        //               padding: 1.5,
        //             }}
        //           >
        //             <Button
        //               onClick={() => setActive('login')}
        //               variant={active === 'login' ? 'contained' : 'text'}
        //               fullWidth
        //               sx={{
        //                 maxWidth: '50%',
        //                 color: '#fff',
        //                 fontWeight: 'bold',
        //               }}
        //             >
        //               Login
        //             </Button>
        //             <Button
        //               onClick={() => setActive('signup')}
        //               variant={active === 'signup' ? 'contained' : 'text'}
        //               fullWidth
        //               sx={{
        //                 maxWidth: '50%',
        //                 color: '#fff',
        //                 fontWeight: 'bold',
        //               }}
        //             >
        //               Sign up
        //             </Button>
        //           </Stack>
        //         ) : null}
        //         {active === 'login' ? <Login /> : null}
        //         {active === 'signup' ? <Signup /> : null}
        //         {/* {active === 'forgot_password' ? (
        //                             <ForgotPassword setActive={setActive} setActiveEmail={setActiveEmail} />
        //                         ) : null}
        //                         {active === 'verify_token' ? (
        //                             <VerifyToken setActive={setActive} email={activeEmail} setAuthorizeToken={setAuthorizeToken} />
        //                         ) : null}
        //                         {active === 'update_password' ? (
        //                             <UpdatePassword setActive={setActive} email={activeEmail} authorizeToken={authorizeToken} />
        //                         ) : null} */}
        //       </Stack>
        //     </Box>
        //   </Box>
        // </>

        <>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100vh',
            }}
          >
            <Grid container justifyContent="center" alignItems="center">
              <Grid item xs={11.5} md={3.4}>
                <Card
                  sx={{
                    background:
                      'linear-gradient(180deg, #07080F 0%, #0F1116 100%)',
                    borderRadius: '16px 16px 16px 0px',
                    border: '1px solid #1A1E28',
                  }}
                >
                  <Box
                    sx={{
                      backgroundColor: '#0D0D1A',
                      border: '1px solid #1A1E28',
                    }}
                  >
                    <Box
                      component={'img'}
                      src={'/main-logo.png'}
                      alt="BiltzDay.ai"
                      height={27}
                      sx={{
                        marginTop: '12px',
                        marginLeft: '18px',
                        marginBottom: '5px',
                      }}
                    />
                  </Box>
                  <Box sx={{ padding: '20px 40px' }}>
                    <Stack >
                      {(active === 'signup' || active === 'login') && (
                        <Stack

                          direction="row"
                          flexWrap="nowrap"
                          sx={containerStyles}
                        >
                          <Button
                            onClick={() => setActive('login')}
                            variant={active === 'login' ? 'contained' : 'text'}
                            fullWidth
                            size='small'
                            sx={buttonStyles}
                          >
                            Login
                          </Button>
                          <Button
                            onClick={() => setActive('signup')}
                            variant={active === 'signup' ? 'contained' : 'text'}
                            fullWidth
                            size='small'
                            sx={buttonStyles}
                          >
                            Sign up
                          </Button>
                        </Stack>
                      )}

                      {active === 'login' && <Login />}
                      {active === 'signup' && <Signup />}
                    </Stack>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </>
      )}
    </>
  );
};

export default Index;
