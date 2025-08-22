
"use client"
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { Box, Typography, Avatar, Grid } from "@mui/material"
import { Button } from 'antd';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Paper from '@mui/material/Paper';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import { addTracker } from '@/utils/http';
import toast from 'react-hot-toast';
import { TOASTCONFIGURATION } from '@/utils/constants';
import Loader from '../Loader';
import { useRouter } from 'next/navigation';
import DoneIcon from '@mui/icons-material/Done';


const ReviewTracker = ({ sentences, setStep, step, data }: any) => {
    const router = useRouter();
    const [isExpanded, setIsExpanded] = React.useState<any>(false);
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        if (step === 3) {
            setIsExpanded("panel4");
        }
    }, [step])

    const handleChange = (panel: any) => (event: any, expanded: any) => {
        if (step === 3) {
            setIsExpanded(expanded ? panel : false);
        }
    };

    const publishClickHandler = async () => {
        setLoading(true);
        const publishedResponse: any = await addTracker({
            name: data?.tracker,
            description: data?.description,
            speaker: data?.speaker,
            examples: data?.examples,
            time: new Date().toString(),
        })

        if (publishedResponse?.error) {
            toast.error("Error in publishing tracker", TOASTCONFIGURATION);
        } else if (publishedResponse?.data) {
            router.replace("/tracker")
            setStep(4);
            setIsExpanded(false);
        }

        setLoading(false);
    }

    return (
        <>
            <Loader loading={loading} handleClose={() => setLoading(false)} />
            <Box sx={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "Center" }}>
                <Accordion sx={{ width: "700px" }} expanded={isExpanded === 'panel4'} onChange={handleChange('panel4')}>
                    <AccordionSummary
                        expandIcon={null}
                        aria-controls="panel1-content"
                        id="panel1-header"

                    >
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ 
                                bgcolor: step === 3 ? "#5D22FE" : (step >= 4 ? "#0ECE94" : "transparent"),
                                border: step >= 4 ? "unset" : "2px solid #5D22FE",
                                mr: "10px", color: "#DAFDFF",
                                fontSize: "24",
                                width: "51px",
                                height: "51px"
                            }}>{step >= 4 ? <DoneIcon fontSize='small' /> : 4}</Avatar>
                            <Typography sx={{ fontSize: "24px", fontWeight: "100" }}
                            >Review & Publish</Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ width: "100%" }} >
                        <p style={{ fontSize: "14px", fontWeight: "400", color: "#DAFDFF" }}>Review sample results</p>
                        <p style={{ fontSize: "14px", fontWeight: "400", color: "#6D7894" }}>Satisfied? publish this tracker.</p>

                        <p style={{ marginTop: 24, marginBottom: 24, fontSize: "14px", fontWeight: "400", color: "#DAFDFF" }}>Examples:</p>
                        {
                            data?.examples?.map((item: any, key: number) => {
                                return (
                                    <Box key={key} sx={{ mt: key === 0 ? 0 : 2 }}>
                                        <Box sx={{ flexGrow: 1 }}>
                                            <p
                                                style={{
                                                    fontSize: '12px',
                                                    fontWeight: 400,
                                                    letterSpacing: '0.005em',
                                                    textAlign: 'left',
                                                    color: '#DAFDFF99'
                                                }}
                                            >
                                                {`(${key + 1}) ${item}`}
                                            </p>
                                        </Box>
                                    </Box>
                                )
                            })
                        }

                        <p style={{ marginTop: 24, fontSize: "14px", fontWeight: "400", color: "#DAFDFF" }}>Selected Tag Sentences</p>
                        {
                            sentences?.filter((item: any) => (item?.isSelected))?.map((item: any, key: number) => {
                                return (
                                    <Box key={key} sx={{ mt: key === 0 ? 0 : 2, borderBottom: " 2px solid #899EA24D" }}
                                    >
                                        <Card sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, paddingTop: 2, paddingBottom: 2 }}>
                                            {/* <Box
                                                sx={{
                                                    width: '150px',
                                                    height: '80px',
                                                    backgroundColor: '#D9D9D9',
                                                    borderRadius: '8px',
                                                    boxShadow: 2,
                                                    padding: "16px"
                                                }}
                                            >
                                            </Box> */}

                                            <Box sx={{ flexGrow: 1 }}>
                                                <CardHeader sx={{ padding: "3px" }}
                                                    title={
                                                        <p
                                                            style={{
                                                                fontSize: '16px',
                                                                fontWeight: 400,
                                                                lineHeight: '20px',
                                                                letterSpacing: '0.005em',
                                                                textAlign: 'left'

                                                            }}
                                                        >
                                                            {item.heading}
                                                        </p>
                                                    }
                                                    subheader={
                                                        <p
                                                            style={{
                                                                fontSize: '12px',
                                                                fontWeight: 400,
                                                                lineHeight: '20px',
                                                                letterSpacing: '0.005em',
                                                                textAlign: 'left',
                                                                color: '#DAFDFF99'
                                                            }}
                                                        >
                                                            {item?.speakers?.join(', ')}
                                                        </p>
                                                    }
                                                />
                                                <Box sx={{ display: "flex" }}>
                                                    {/* <Paper sx={{ marginBottom: 1, padding: 1 }}>
                                                        <Button size='large'
                                                            type='primary'
                                                            style={{
                                                                height: '30px',
                                                                backgroundColor: "#5D22FE",
                                                                borderRadius: "4px",
                                                                color: "#DAFDFF",
                                                                padding: "4px"

                                                            }}
                                                        >
                                                            {item.time}</Button>
                                                    </Paper> */}
                                                    <Paper sx={{ marginBottom: 1, mt: 1 }}>
                                                        <div style={{ fontWeight: 400, color: "#6D7894", fontSize: "14px" }}
                                                            dangerouslySetInnerHTML={{ __html: (item?.text || "-") }}
                                                        ></div>
                                                    </Paper>
                                                </Box>

                                            </Box>
                                        </Card>
                                    </Box>
                                )
                            })
                        }
                        <Grid item xs={12} p={2} sx={{ textAlign: "center" }}>
                            <Button
                                size='large'
                                type='primary'
                                style={{
                                    height: '48px',
                                    width: "145px",
                                    backgroundColor: "#5D22FE",
                                    borderRadius: "8px",
                                    color: "#DAFDFF",
                                    fontSize: "20px",
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: "0 auto"
                                }}
                                onClick={publishClickHandler}
                            >
                                <PlayCircleIcon style={{ marginRight: '8px' }} />
                                Publish
                            </Button>
                        </Grid>

                    </AccordionDetails>
                </Accordion>
            </Box>
        </>
    )
}

export default ReviewTracker