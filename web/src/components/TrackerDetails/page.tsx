"use client"
import * as React from 'react';
import { Box, Grid, Divider } from "@mui/material"
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Loader from '../Loader';
import { useRouter } from 'next/navigation';
import { getTrackerSearchResults } from '@/utils/http';
import Header from '../MainLayout/Header';
const TrackerDetails = ({ id }: any) => {
    const router = useRouter();
    const [loading, setLoading] = React.useState(true);
    const [tracker, setTracker] = React.useState<any>({});
    React.useEffect(() => {
        if (id) {
            getSingleTrackerDetails();
        }
    }, [id])
    const getSingleTrackerDetails = async () => {
        const { data }: any = await getTrackerSearchResults(id);
        if (data) {
            setTracker(data?.trackerDetails);
        }
        setLoading(false);
    }


    return (
        <>
            <Header />
            <Loader loading={loading} handleClose={() => setLoading(false)} />
            <Grid container justifyContent={'center'} alignItems={'center'} display={'flex'} height={'100%'} >
                <Grid item xs={7.5} >
                    <Box sx={{
                        height: "calc(100vh - 100px)",
                        overflowY: "scroll",
                        padding: "10px",
                        // '&::-webkit-scrollbar': {
                        //     width: '1px',
                        // },
                        // '&::-webkit-scrollbar-thumb': {
                        //     backgroundColor: '#fff', // Thumb color
                        //     borderRadius: '4px',
                        // },
                        // '&::-webkit-scrollbar-track': {
                        //     backgroundColor: '#fff', // Track color
                        // },
                    }}>
                        <p style={{ fontSize: "28px", fontWeight: "600", color: "#fff", marginBottom: 10 }}>
                            {tracker?.tracker?.name}
                        </p>
                        <Box sx={{ width: "100%", }}>
                            <Card sx={{ padding: "20px 10px", backgroundColor: "#1E2330" }}>
                                {
                                    tracker?.answer?.map((item: any, key: number) => {
                                        return (
                                            <Box>
                                                <CardHeader sx={{ padding: "3px" }}
                                                    title={
                                                        <p
                                                            style={{
                                                                fontSize: '18px',
                                                                fontWeight: 500,
                                                                lineHeight: '20px',
                                                                letterSpacing: '0.005em',
                                                                textAlign: 'left',
                                                                color: "#DAFDFF"
                                                            }}
                                                        >
                                                            {item?.heading}
                                                        </p>
                                                    }
                                                    subheader={
                                                        <p
                                                            style={{
                                                                fontSize: '11px',
                                                                fontWeight: 400,
                                                                lineHeight: '20px',
                                                                letterSpacing: '0.005em',
                                                                textAlign: 'left',
                                                                color: '#899EA2'
                                                            }}
                                                        >
                                                            {item?.speaker}
                                                        </p>
                                                    }
                                                />
                                                <Box sx={{ marginLeft: "4px", marginTop: "8px" }}>
                                                    <div style={{ fontWeight: 400, color: "#DAFDFF99", fontSize: "12px" }}
                                                        dangerouslySetInnerHTML={{ __html: ((item?.word || item?.answer) || "-") }}
                                                    ></div>
                                                </Box>
                                                <Divider sx={{ marginTop: "12px", marginBottom: "10px", borderColor: "#899EA24D" }} />
                                            </Box>
                                        )
                                    })
                                }
                            </Card>
                        </Box >
                    </Box>
                </Grid>

            </Grid>

        </>
    )
}
export default TrackerDetails