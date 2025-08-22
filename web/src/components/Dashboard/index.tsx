"use client"
import { Box, Button, Grid } from "@mui/material";
import Footer from "../../components/MainLayout/Footer";
import CallsTable from "./comps/CallsTable";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllRecallMeetings } from "@/utils/http";
import { formatDateTime } from "@/utils/methods";
import InviteBot from "../InviteBot";
import Header from "../MainLayout/Header";
const Dashboard = () => {
    const router = useRouter();
    const [meetings, setMeetings] = useState([]);
    const [openInviteBot, setOpenInviteBot] = useState(false);

    useEffect(() => {
        getAllMeetingsHandler();
    }, [])

    const getAllMeetingsHandler = async () => {
        const { data } = await getAllRecallMeetings() as unknown as any;
        if (data?.meetings?.length > 0) {
            data?.meetings?.map((item: any, index: number) => {
                const dateTime = formatDateTime(new Date(item?.time || new Date()));

                item.name = `Call recording #${index + 1}`
                item.date = dateTime?.date;
                item.time = dateTime.time;
            })

            setMeetings(data.meetings)
        }
    }
const closeModal=()=>{
    setOpenInviteBot(false)
}
    return (
        <>
          <Footer />
            <Box sx={{
                flexGrow: 1,
            }}>
                <Box
                    sx={{
                        ".ScrollbarsCustom-Thumb": {
                            backgroundColor: '#1E2330 !important',
                        },
                        ".ScrollbarsCustom-Content": {
                            display: 'flex'
                        }
                    }}
                >
                    <Box
                        sx={{
                            flex: 1,
                            pt: 6,
                            px: {
                                sm: 6,
                                md: 8,
                                lg: 12
                            },
                            maxWidth: 'calc(100vw - 18px)',
                            marginInline: 'auto'
                        }}
                    >
                        <Box
                            gap={1}
                            py={3}
                            pr={3}
                            display={'flex'}
                            justifyContent={'flex-end'}
                            width={'100%'}
                        >
                            {/* <Button
                                onClick={() => {
                                    router.push("/query")
                                }}
                                variant="contained"
                            >
                                Query Transcripts
                            </Button>

                            <Button variant="contained" onClick={() => setOpenInviteBot(true)}>
                                Invite Bot
                            </Button> */}
                        </Box>
                        <Grid container spacing={3} sx={{ width: '100%'}}>
                            <Grid item xs={16}>
                                <CallsTable meetings={meetings} />
                            </Grid>
                        </Grid>
                    </Box>
                </Box>
            </Box>
            <InviteBot openInviteBot={openInviteBot} closeModal={closeModal}/>
          
        </>
    )
}

export default Dashboard
