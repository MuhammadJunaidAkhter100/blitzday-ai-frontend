"use client"
import React, { useState } from 'react';
import {
    Box,
    Grid,
    Typography, Button
} from '@mui/material';
import { usePathname, useRouter } from "next/navigation";
import Container from '@/components/Container';
import { StyledButton } from '@/components/Dashboard/comps/TableStyles';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import InviteBot from '@/components/InviteBot';

const Header: React.FC = () => {
    const [openInviteBot, setOpenInviteBot] = useState(false);
    const router = useRouter();
    const pathname = usePathname();
    const hideLayout = ['/chat', '/documents']
    const hide = hideLayout.includes(pathname);

    if (hide) {
        return null
    }
    const closeModal = () => {
        setOpenInviteBot(false);
    };
    return (
        <Box>
            <Container>
                <Grid container spacing={3}>
                    <Grid
                        item
                        xs={3}
                        sm={3}
                        container
                        alignItems={'center'}
                        sx={{
                            justifyContent: { xs: 'center', sm: 'flex-start' },
                            minHeight: 100,
                        }}
                    >
                        <Box
                            sx={{ cursor: "pointer" }}
                            onClick={() => router.push('/dashboard')}
                            component={'img'}
                            src={'/main-logo.png'}
                            alt='BiltzDay.ai'
                            width={'130px'}
                        />
                    </Grid>
                    <Grid
                        gap={2}
                        item
                        xs={6}
                        sm={6}
                        container
                        alignItems={'center'}
                        sx={{
                            justifyContent: { xs: 'center' },
                            minHeight: 100,
                        }}>

                        {/* <Button variant="contained" onClick={() => setOpenInviteBot(true)}

                        >
                            <RadioButtonCheckedIcon />   Schedule new bot
                        </Button> */}
                        <Button
                            size="small"
                            onClick={() => setOpenInviteBot(true)}
                            sx={{
                                backgroundColor: '#5D22FE',
                                color: '#DAFDFF',
                                fontSize: '15px',
                                fontWeight: '400',
                                padding: "2px 10px"
                            }}
                            variant="contained"
                        >
                            <RadioButtonCheckedIcon
                                sx={{ color: '#DAFDFF', fontSize: "20px" }}
                            />
                            {' '}{' '}
                            Schedule new bot
                        </Button>
                        <Button
                            size="small"
                            variant="contained"
                            sx={{
                                backgroundColor: '#5D22FE',
                                color: '#DAFDFF',
                                fontSize: '15px',
                                fontWeight: '400',
                                padding: "2px 10px"
                            }}
                            onClick={() => {
                                router.replace('/query');
                            }}  >
                            Query Transcripts
                        </Button>

                        {/* <Button variant="contained" >
                            Define Tracker
                        </Button> */}

                    </Grid>
                    <Grid
                        item
                        xs={3}
                        sm={3}
                        container
                        alignItems={'center'}
                        sx={{
                            justifyContent: { xs: 'center', sm: 'flex-end' },
                            minHeight: 100,
                        }}
                    >

                    </Grid>
                </Grid>
            </Container>
            <InviteBot openInviteBot={openInviteBot} closeModal={closeModal} />
        </Box>
    )
}

export default Header
