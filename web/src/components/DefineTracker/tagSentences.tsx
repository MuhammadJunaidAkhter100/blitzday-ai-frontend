

"use client"
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { Box, Grid, Typography, Avatar, IconButton } from "@mui/material"
import { Button } from 'antd';
import { CustomTextField } from './styles/index';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import VolumeDown from '@mui/icons-material/VolumeDown';
import VolumeUp from '@mui/icons-material/VolumeUp';
import PauseIcon from '@mui/icons-material/Pause';
import StopIcon from '@mui/icons-material/Stop';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import Loader from '../Loader';
import { getSentencesFromTranscripts } from '@/utils/http';
import toast from 'react-hot-toast';
import { TOASTCONFIGURATION } from '@/utils/constants';
import DoneIcon from '@mui/icons-material/Done';

type FieldType = {
    email?: string;
    name?: string;
    password?: string;
    companyName?: string;
    confirm_passwored?: string;
    run_at_startup?: boolean;
};


const TagSentences = ({ data, sentences, setSentences, setStep, step }: any) => {
    const [isExpanded, setIsExpanded] = React.useState<any>(false);
    const [loading, setLoading] = React.useState(false);

    const [currentIndex, setCurrentIndex] = React.useState(0);

    React.useEffect(() => {
        if (step === 2) {
            setLoading(true);
            getTagSentences();
            setIsExpanded("panel3");
        }
    }, [step])

    const handleChange = (panel: any) => (event: any, expanded: any) => {
        if (step === 2) {
            setIsExpanded(expanded ? panel : false);
        }
    };

    const optionClickHandler = (selectedValue: any) => {
        if (currentIndex + 1 === sentences?.length) {
            setStep(3);
            setIsExpanded(false);
        }
        setCurrentIndex(currentIndex + 1);

        if (selectedValue === 'yes') {
            sentences[currentIndex].isSelected = true;
        }
    }

    const getTagSentences = async () => {
        // const payload = {
        //     name: "Top development langauge for programming",//data?.tracker,
        //     examples: [
        //         "Comparison between programming langauges",
        //         "Is javascript best?",
        //         "Programming languages are boring to learn"
        //     ]//data?.examples
        // }

        const payload = {
            name: data?.tracker,
            description: data?.description,
            examples: data?.examples
        }

        const sentenceResponse: any = await getSentencesFromTranscripts(payload)

        if (sentenceResponse?.error) {
            toast.error("Error in getting tagging sentences", TOASTCONFIGURATION);
        } else if (sentenceResponse?.data) {
            let speakers: any = [];
            const tagSentences = sentenceResponse?.data?.taggingSentences || [];
            const refinedSentences = tagSentences?.map((item: any) => {
                if (item?.text) {
                    const matches = item?.text.match(/{{(.*?)}}/g);
                    const uniqueValues = Array.from(new Set(matches?.map((match: any) => match?.replace(/{{|}}/g, '')?.trim())));
                    const refinedText = item?.text.replace(/{{.*?}}/g, '').replace(/\s+/g, ' ').trim();
                    if (uniqueValues?.length > 0) speakers = uniqueValues;

                    return {
                        id: item?.id,
                        speakers: uniqueValues,
                        text: refinedText
                    }
                }
            })

            refinedSentences?.map((item: any) => {
                if (item.id === 99) item.speakers = speakers
            })

            setSentences(refinedSentences || []);
        }

        setLoading(false);
    }

    return (
        <>
            <Loader loading={loading} handleClose={() => setLoading(false)} />
            <Box sx={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "Center", mt: 2, mb: 2 }} >
                <Accordion sx={{ width: "700px" }} expanded={isExpanded === 'panel3'} onChange={handleChange('panel3')}>
                    <AccordionSummary
                        expandIcon={null}
                        aria-controls="panel1-content"
                        id="panel1-header"
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ 
                                bgcolor: step === 2 ? "#5D22FE" : (step >= 3 ? "#0ECE94" : "transparent"),
                                border: step >= 3 ? "unset" : "2px solid #5D22FE",
                                mr: "10px", color: "#DAFDFF",
                                fontSize: "24",
                                width: "51px",
                                height: "51px"
                            }}>{step >= 3 ? <DoneIcon fontSize='small' /> : 3}</Avatar>
                            <Typography sx={{ fontSize: "24px", fontWeight: "100" }}
                            > Tag sentences</Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ width: "100%" }}>
                        <Box >
                            {sentences?.filter((item: any) => item.text !== "<p></p>")?.map((item: any, index: number) => {
                                return currentIndex === index && <Box sx={{ width: '100%', overflow: 'hidden', padding: "0px" }}>
                                    <h5 style={{
                                        fontSize: '12px',
                                        fontWeight: 400,
                                        lineHeight: '20px',
                                        letterSpacing: '0.005em',
                                        textAlign: 'left'
                                    }}>
                                        {item?.speakers?.join(', ')}
                                    </h5>
                                    <div style={{
                                        marginTop: 8,
                                        fontSize: '14px',
                                        lineHeight: '20px',
                                        letterSpacing: '0.005em',
                                        textAlign: 'left',
                                        color: '#899EA2'
                                    }}
                                        dangerouslySetInnerHTML={{ __html: (item?.text || "-") }}
                                    >

                                    </div>
                                    <Box sx={{ mt: 5, mb: 1, textAlign: "center", width: "100%", display: "flex", justifyContent: "center", gap: 1 }}>
                                        <Button size="large" style={{ fontSize: "14px", fontWeight: "400", color: "#DAFDFF", border: "1px solid #DAFDFF", background: "transparent" }} onClick={() => optionClickHandler('yes')}>Yes</Button>
                                        <Button size="large" style={{ fontSize: "14px", fontWeight: "400", color: "#DAFDFF", border: "1px solid #DAFDFF", background: "transparent" }} onClick={optionClickHandler}> No</Button>
                                        <Button size="large" style={{ fontSize: "14px", fontWeight: "400", color: "#DAFDFF", border: "1px solid #DAFDFF", background: "transparent" }} onClick={optionClickHandler}>Not Sure</Button>
                                    </Box>
                                </Box>
                            })}
                        </Box>


                    </AccordionDetails>
                </Accordion>
            </Box>
        </>
    )
}

export default TagSentences
