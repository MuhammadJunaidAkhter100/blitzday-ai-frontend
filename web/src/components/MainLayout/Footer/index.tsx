'use client';
import { Box, Grid, Typography, Button, Avatar } from '@mui/material';
import React, { useState, useEffect } from 'react';

import { usePathname, useRouter } from 'next/navigation';
import Container from '@/components/Container';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import InviteBot from '@/components/InviteBot';
import { getUserName } from '@/utils/methods';
const Footer: React.FC = () => {
  const [openInviteBot, setOpenInviteBot] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const router = useRouter();
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const pathname = usePathname();
  const hideLayout = ['/chat', '/documents'];
  const hide = hideLayout.includes(pathname);

  if (hide) {
    return null;
  }
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleLogout = () => {
    localStorage.clear();
    router.replace('/login');
  };
  const closeModal = () => {
    setOpenInviteBot(false);
  };
  useEffect(() => {
    setUserName(getUserName());
  }, [])
  return (
    <>
      <Box 
      // sx={{ backgroundColor: '#1A1E28' }}
      >
        <Container>
          <Grid container spacing={5}>
            <Grid
              item
              xs={2}
              sm={2}
              container
              alignItems={'center'}
              sx={{
                justifyContent: { xs: 'center', sm: 'flex-start' },
                minHeight: 100,
            }}
            >
              <Box
                sx={{ cursor: 'pointer' }}
                onClick={() => router.push('/dashboard')}
                component={'img'}
                src={'/main-logo.png'}
                alt="BiltzDay.ai"
                width={'130px'}
              />
            </Grid>
            <Grid
              gap={0.9}
              item
              xs={8}
              sm={8}
              container
              alignItems={'center'}
              sx={{
                justifyContent: { xs: 'center' },
                minHeight: 100,
              }}
            >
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
                />{' '}{' '}
                Schedule new bot
              </Button>
              <Button
                size="small"
                onClick={() => {
                  router.replace('/query');
                }}
                sx={{
                  backgroundColor: '#5D22FE',
                  color: '#DAFDFF',
                  fontSize: '15px',
                  fontWeight: '400',
                  padding: "2px 10px"
                }}
                variant="contained"
              >
                Transcripts Query
              </Button>
              <Button
                size="small"
                sx={{
                  backgroundColor: '#5D22FE',
                  color: '#DAFDFF',
                  fontSize: '15px',
                  fontWeight: '400',
                  padding: "2px 10px",
                  width: "10px"
                }}
                variant="contained"
                onClick={() => {
                  router.replace('/tracker');
                }}
              >
                Tracker
              </Button>
            </Grid>
            <Grid
              item
              xs={2}
              sm={2}
              container
              alignItems={'center'}
              sx={{
                justifyContent: { xs: 'center', sm: 'flex-end' },
                minHeight: 100,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                <Avatar
                  variant="rounded"
                  onClick={handleClick}
                  sx={{
                    backgroundColor: '#5D22FE',
                    color: '#DAFDFF',
                    fontSize: '20px',
                    fontWeight: '400',
                    overflow: 'visible',
                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                    padding: "2px 10px",
                  }}
                >
                  {userName?.charAt(0)}
                </Avatar>
              </Box>
              <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={open}
                onClose={handleClose}
                onClick={handleClose}
              >
                <MenuItem
                  sx={{
                    color: '#DAFDFF',
                    fontSize: '16px',
                    fontWeight: '400',
                    overflow: 'visible',
                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                  }}
                  onClick={handleLogout}
                >
                  Logout
                </MenuItem>
              </Menu>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <InviteBot openInviteBot={openInviteBot} closeModal={closeModal} />
    </>
  );
};

export default Footer;
