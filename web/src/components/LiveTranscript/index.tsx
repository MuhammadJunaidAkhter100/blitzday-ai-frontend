"use client"

import { Box, Grid } from "@mui/material";
import Footer from "../../components/MainLayout/Footer";
import TranscriptDetails from "./comps/TranscriptDetails";
import { useEffect, useState } from "react";
import { getSingleRecallMeetings } from "@/utils/http";


const LiveTranscript = ({ id }: any) => {
    const [meeting, setMeeting] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            getSingleMeetingDetail(id);
        }
    }, [id])

    const getSingleMeetingDetail = async (id: string) => {
        const { data } = await getSingleRecallMeetings(id) as unknown as any;
        if (data) {
            setMeeting(data?.meeting);
        }

        setLoading(false);
    }

    return (<>
            <Footer />
        <Box
            sx={{
                height: "calc(100vh - 100px)",
                flex: 1,
                py: 6,
                px: {
                    sm: 6,
                    md: 8,
                    lg: 12
                },
                display: 'flex',
            }}
        >
            {!loading && (
                <Grid container spacing={3} sx={{ flexGrow: 1 }} height={'100%'}>
                    <Grid item sm={24} md={24} lg={24}>
                        <TranscriptDetails meeting={meeting}/>
                    </Grid>
                </Grid>
            )}
        </Box>
    </>
    )
}

export default LiveTranscript
