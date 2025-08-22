"use client";
import {
    Card,
    CardHeader,
    CardContent,
    Typography,
    Box,
    Stack,
    Avatar,
    Button,
    TextField,
    InputAdornment,
    IconButton
} from "@mui/material";
import { useState } from "react";
import { East, Pause, Close } from '@mui/icons-material';
import { singleMeetingTimeStampFormatter } from "@/utils/methods";

const TranscriptDetails = ({ meeting }: any) => {
    const [view_answer, setViewAns] = useState(true)
    const handleToggleAnswer = () => {
        setViewAns((prev) => !prev);
    };
    return (
        <>
            <Card
                sx={{
                    height: "calc(100vh - 150px)",
                    bgcolor: 'background.paper',
                    border: 1,
                    borderColor: '#0E1016',
                    borderRadius: 3,
                    width: "100%",

                }}
            >
                <CardHeader
                    sx={{
                        padding: '22px 30px',
                        bgcolor: 'background.light',
                        ".MuiCardHeader-content": {
                            'span': {
                                fontSize: '20px',
                                fontWeight: 400,
                                lineHeight: '24.26px',
                                color: "#DAFDFF"
                            }
                        },
                        backgroundColor: "#1A1E28"
                    }}
                    title={'Transcript details'}
                />
                <CardContent
                    sx={{
                        padding: '14px 22px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                        width: "100%",
                        margin: "0 auto",
                        maxHeight: "85%",
                        overflowY: "auto",
                        backgroundColor: "#0E1016"
                    }}
                >

                    {meeting?.transcript?.map((item: any, i: number) => {
                        const speaker = item?.speaker;
                        let avatarKey = speaker?.charAt(0) || 'U';

                        return (
                            <Stack
                                key={i}
                                direction={'row'}
                                gap={1}
                                sx={{
                                    bgcolor: '#13151D',
                                    borderRadius: "24px",
                                    p: 1,
                                    pb: 3,
                                }}
                            >

                                <Box
                                    sx={{
                                        width: '100%',
                                        pr: 2,
                                        display: 'flex',
                                        flexDirection: 'column'
                                    }}
                                >
                                    <Stack
                                        direction={'row'}
                                        gap={2}
                                        alignItems={'center'}
                                        justifyContent={'space-between'}
                                        sx={{
                                            py: 1,
                                        }}
                                    >
                                        <Box
                                            gap={2}
                                            sx={{ display: "flex" }}
                                        >
                                            <Avatar
                                                sx={{
                                                    borderRadius: '50%',
                                                    backgroundColor: !item?.client ? "#5D22FE" : "#f50057",
                                                    width: 50, height: 50
                                                }}
                                            >
                                                {avatarKey}
                                            </Avatar>
                                            <Typography
                                                variant="body1"
                                                color={!item?.client ? "#5D22FE" : 'primary.main'}
                                                fontWeight={400}
                                                sx={{ fontSize: "16px" }}
                                            >
                                                {speaker}
                                            </Typography>
                                        </Box>

                                        <h4
                                            // variant="body1"
                                            // color={'text.secondary'}
                                            style={{ color: "#899EA2", fontSize: "16px", fontWeight: "400" }}
                                        >
                                            {item?.time ? singleMeetingTimeStampFormatter(item?.time) : '-'}
                                        </h4>
                                    </Stack>

                                    <p
                                        // variant="body1"
                                        // color={'text.secondary'}
                                        style={{ color: "#899EA2", fontSize: "16px", fontWeight: "400", margin: "0px 0px 0px 70px", lineHeight: "19.41px" }}
                                    >
                                        {item?.word}
                                    </p>
                                    {/* {!view_answer && (
                                        <Button
                                        onClick={handleToggleAnswer}
                                            variant="contained"
                                            size={'small'}
                                            endIcon={<East />}
                                            sx={{
                                                mt: 1,
                                                ml: 'auto',
                                                borderRadius: 5,
                                            }}
                                        >
                                            View answer
                                        </Button>
                                    )}
                                   {view_answer && (
                                        <Box
                                            sx={{
                                                position: 'relative',
                                                bgcolor: 'primary.main',
                                                borderRadius: 3,
                                                py: 2,
                                                px: 2.5,
                                                mt: 2,
                                            }}
                                        >
                                            <IconButton
                                                onClick={() => setViewAnswer(false)}
                                                sx={{
                                                    position: 'absolute',
                                                    top: 2,
                                                    right: 8,
                                                    color: '#DAFDFF',
                                                }}
                                                size="small"
                                            >
                                                <Close  size="small" />
                                            </IconButton>
                                            <h4
                                                style={{
                                                    color: "#DAFDFF",
                                                    fontSize: "16px",
                                                    fontWeight: "400"
                                                }}
                                            >
                                                {answer}
                                            </h4>
                                        </Box>
                                    )}  */}
                                </Box>
                            </Stack>
                        )
                    })}
                    {/* <TextField
                        placeholder="Generating..."
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton >
                                        <Pause />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            color: "#1E2330",
                            fontSize: "14px",
                            fontWeight: "400",
                            lineHeight: "20px",
                            backgroundColor: '#1E2330',
                            border: "2px solid #1A1E28",
                            borderRadius: "16px",
                            padding: "3px 4px 4px 5px",
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    borderColor: '#1A1E28',
                                },
                                '&:hover fieldset': {
                                    borderColor: '#1A1E28',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#1A1E28',
                                },
                            },
                        }}
                    /> */}
                </CardContent>
            </Card>
        </>

    )
}

export default TranscriptDetails;
