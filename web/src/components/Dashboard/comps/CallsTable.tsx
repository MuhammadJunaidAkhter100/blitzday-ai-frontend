import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import {
  Box,
  Table,
  TableBody,
  Avatar,
  TableContainer,
  TableRow,
  Typography,
  Stack,
  Button,
} from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';

import {
  TableHead,
  HeaderCell,
  BodyCell,
  CustomAvatarGroup,
  StyledButton,
} from './TableStyles';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { getUserName } from '@/utils/methods';

const defaultStyle = {
  backgroundColor: '#1a1e28 !important',
  color: '#fff',
  fontSize: '10px',
  '&:hover': {
    backgroundColor: '#fff !important',
    color: '#000',
  },
};

const selectedStyle = {
  backgroundColor: '#fff !important',
  color: '#000000',
  fontSize: '10 px',
  '&:hover': {
    backgroundColor: '#blue',
    color: '#000',
  },
};

const CallsTable = ({ meetings }: any) => {
  const router = useRouter();
  const [filter, setFilter] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [userName, setUserName] = useState<string | null>(null);

  const detailsClickHandler = async (id: string) => {
    router.push(`/transcript/${id}`);
  };

  const handleFilterChange = (type: string) => {
    setFilter(type);
  };

  const handleClearFilter = () => {
    setFilter(null);
  };

  const filteredMeetings = meetings?.filter((item: any) => {
    if (filter) {
      return item?.meetingPlatform === filter;
    } else {
      return item;
    }
  });
  const handleMeetingIcon = (meetingPlatform: any) => {
    switch (meetingPlatform) {
      case 'meet':
        return '/meets1.png';
      case 'teams':
        return '/teams1.png';
      case 'zoom':
        return '/zoom1.png';
      default:
        return '';
    }
  };
  useEffect(() => {
    setUserName(getUserName());
  }, []);
  return (
    <>
      <ToastContainer />
      <Box >
 <Box display="flex" justifyContent="center" mb={2} >
        <Stack direction="row" spacing={2}>
          <Button
            size="small"
            sx={!filter ? selectedStyle : defaultStyle}
            onClick={handleClearFilter}
          >
            All
          </Button>

          <Button
            startIcon={
              <Image src="/meets1.png" alt="Zoom" width={24} height={24} />
            }
            size="small"
            onClick={() => handleFilterChange('meet')}
            sx={filter === 'meet' ? selectedStyle : defaultStyle}
          >
            Meet
          </Button>

          <Button
            size="small"
            startIcon={
              <Image src="/zoom1.png" alt="Zoom" width={24} height={24} />
            }
            onClick={() => handleFilterChange('zoom')}
            sx={filter === 'zoom' ? selectedStyle : defaultStyle}
          >
            Zoom
          </Button>
          <Button
            startIcon={
              <Image src="/teams1.png" alt="Zoom" width={24} height={24} />
            }
            size="small"
            onClick={() => handleFilterChange('teams')}
            sx={filter === 'teams' ? selectedStyle : defaultStyle}
          >
            Teams
          </Button>
        </Stack>
      </Box>

      <Box>
      <TableContainer sx={{ height: 'calc(100vh - 250px)', overflowY: 'auto', scrollbarWidth: 'thin',
        scrollbarColor: '#5D22FE transparent',
        '&::-webkit-scrollbar': {
          width: '8px',
          borderRadius: '25px',
        },
        '&::-webkit-scrollbar-track': {
          background: 'transparent',
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: '#5D22FE',
          borderRadius: '25px',
          border: '2px solid transparent',
          backgroundClip: 'content-box',
        },
        '&::-webkit-scrollbar-button': {
          display: 'none',
        }, }}>
  <Table
    sx={{
      width: '100%',
      borderCollapse: 'separate',
      borderSpacing: '0px 16px',
    }}
    aria-label="call recordings"
  >
    <TableHead>
      <TableRow>
        {['', 'Title', 'Type', 'Date', 'Time', 'Duration', 'Participants', ''].map(
          (item, i) => (
            <HeaderCell
              key={i}
              sx={{
                position: 'sticky',
                top: 0,
                backgroundColor: '#000', // Match this to your table's background color
                zIndex: 1, // Ensure the header stays on top
              }}
            >
              {item}
            </HeaderCell>
          )
        )}
      </TableRow>
    </TableHead>

    <TableBody >
              {filteredMeetings?.length == 0 ? (
                <TableRow>
                  <BodyCell sx={{ padding: '9px' }} colSpan={7} align="center">
                    <h3>No meetings to show</h3>
                  </BodyCell>
                </TableRow>
              ) : (
                filteredMeetings?.map((meeting: any) => (
                  <TableRow key={meeting.id}>
                    <BodyCell sx={{ padding: '9px' }} width={60}>
                      <Avatar
                        sx={{
                          bgcolor: '#5D22FE',
                          color: '#DAFDFF',
                          fontSize: '24px',
                          fontWeight: '500',
                          textAlign: 'center',
                        }}
                        variant="rounded"
                      >
                        {userName?.charAt(0)}
                      </Avatar>
                    </BodyCell>
                    <BodyCell sx={{ padding: '9px' }} width={'30%'}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontSize: '20px',
                          fontWeight: '400',
                          color: '#DAFDFF',
                        }}
                      >
                        {meeting?.name || '-'}
                      </Typography>
                    </BodyCell>
                    <BodyCell
                      sx={{
                        textTransform: 'uppercase',
                        fontSize: 16,
                        fontWeight: '400',
                        color: '#DAFDFF',
                        padding: '9px',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {handleMeetingIcon(meeting?.meetingPlatform) && (
                          <Image
                            src={handleMeetingIcon(meeting?.meetingPlatform)}
                            alt=""
                            width={35}
                            height={35}
                            style={{ marginRight: '10px' }}
                          />
                        )}
                        {meeting?.meetingPlatform || '-'}
                      </Box>
                    </BodyCell>

                    <BodyCell sx={{ padding: '9px' }}>
                      {meeting?.date || '-'}
                    </BodyCell>
                    <BodyCell sx={{ padding: '9px' }}>
                      {meeting?.time || '-'}
                    </BodyCell>
                    <BodyCell sx={{ padding: '9px' }}>
                      {meeting?.duration || '-'}
                    </BodyCell>
                    <BodyCell sx={{ padding: '9px' }}>
                      <CustomAvatarGroup max={4}>
                        {meeting.participants.length > 0 ? (
                          <>
                            {meeting.participants.map(
                              (participant: any, index: number) => (
                                <Avatar
                                  sx={{ color: 'white', fontSize: '16px' }}
                                  key={index}
                                  alt={participant}
                                >
                                  {participant?.charAt(0)}
                                </Avatar>
                              ),
                            )}
                          </>
                        ) : (
                          <>-</>
                        )}
                      </CustomAvatarGroup>
                    </BodyCell>
                    <BodyCell
                      sx={{ padding: '9px' }}
                      width={'fit-content'}
                      onClick={() => detailsClickHandler(meeting?.id)}
                    >
                      <Stack
                        direction={'row'}
                        justifyContent={'center'}
                        alignItems={'center'}
                        spacing={1}
                      >
                        <Button
                          size="small"
                          variant="outlined"
                          sx={{
                            color: '#fff',
                            fontSize: '14px',
                            fontWeight: '400',
                            lineHeight: '19.41px',
                            textAlign: 'center',
                            padding: '12px',
                            borderColor: '#ffff',
                          }}
                        >
                          Transcript
                        </Button>
                      </Stack>
                    </BodyCell>
                  </TableRow>
                ))
              )}
            </TableBody>
       
       
          </Table>
        </TableContainer>
      </Box>
      </Box>
     
    </>
  );
};

export default CallsTable;
