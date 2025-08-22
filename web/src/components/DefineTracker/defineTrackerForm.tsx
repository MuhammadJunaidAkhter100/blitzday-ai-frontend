
"use client"
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { Box, Grid, Typography, Avatar, Button } from "@mui/material"
import { Form } from 'antd';
import { CustomSelectField, CustomTextField } from './styles/index';
import DoneIcon from '@mui/icons-material/Done';
type FieldType = {
    email?: string;
    name?: string;
    password?: string;
    companyName?: string;
    confirm_passwored?: string;
    run_at_startup?: boolean;
    tracker?: string;
    description?: string;
    speaker?: string;
    in?: string;
};

const DefineTrackerForm = ({ data, setData, step, setStep }: any) => {
    const [openAccordian, setOpenAccordian] = React.useState<any>(false);

    React.useEffect(() => {
        if (step === 0) {
            setOpenAccordian("panel1")
        }
    }, [step])

    const onFinishHandler = (values: any) => {
        setData({ ...data, ...(values || {}) });
        setStep(1);
        setOpenAccordian(false);
    }

    const handleChange = (panel: any) => (event: any, isExpanded: any) => {
        if (step === 0) {
            setOpenAccordian(isExpanded ? panel : false);
        }
    };

    return (
        <>
            <Box sx={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "Center" }}>
                <Accordion sx={{ width: "700px" }} expanded={openAccordian === 'panel1'} onChange={handleChange('panel1')}>
                    <AccordionSummary
                        expandIcon={null}
                        aria-controls="panel1-content"
                        id="panel1-header"

                    >
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{
                                bgcolor: step >= 1 ? "#0ECE94" : "#5D22FE",
                                border: step >= 1 ? "unset" : "2px solid #5D22FE",
                                mr: "10px", color: "#DAFDFF",
                                fontSize: "24",
                                width: "51px",
                                height: "51px"
                            }}>{step >= 1 ? <DoneIcon fontSize='small' /> : 1}</Avatar>
                            <Typography sx={{ fontSize: "24px", fontWeight: "100", }}>
                                Define tracker
                            </Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ width: "100%" }} >
                        <Box
                        >
                            <Form
                                name="basic"
                                autoComplete="off"
                                onFinish={onFinishHandler}
                                requiredMark={false}
                                layout={'vertical'}
                                style={{ width: '100%' }}
                            >
                                <Grid container>
                                    <Grid item xs={12}>
                                        <Form.Item<FieldType>
                                            label={<span style={{ color: '#6D7894' }}>Tracker</span>}
                                            name="tracker"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Please input tracker name'
                                                },

                                            ]}

                                        >
                                            <CustomTextField
                                                fullWidth
                                                variant="outlined"
                                                placeholder="Add tracker."
                                            />
                                        </Form.Item>
                                    </Grid>

                                    <Grid item xs={12}>
                                        <Form.Item<FieldType>
                                            label={<span style={{ color: '#6D7894' }}>Description</span>}

                                            name="description"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Please input tracker description'
                                                },
                                            ]}
                                        >
                                            <CustomTextField
                                                fullWidth
                                                variant="outlined"
                                                placeholder="Add Description"
                                            />
                                        </Form.Item>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Form.Item<FieldType>
                                            label={<span style={{ color: '#6D7894' }}>Host & participants</span>}

                                            name="speaker"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Please select speaker'
                                                },
                                            ]}
                                        >
                                            <CustomSelectField
                                                placeholder={'Select'}
                                                options={[
                                                    { value: 'host', label: 'Host' },
                                                    { value: 'participants', label: 'Participants' },
                                                    { value: 'anyone', label: 'Anyone' },
                                                ]}
                                            />
                                        </Form.Item>
                                    </Grid>
                                    <Grid item sx={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
                                        <Button
                                            variant='contained'
                                            type='submit'
                                            sx={{
                                                height: '48px',
                                                backgroundColor: "#5D22FE",
                                                borderRadius: "8px",
                                                color: "#DAFDFF",
                                            }}
                                        >
                                            Next
                                        </Button>
                                    </Grid>
                                </Grid>
                            </Form>
                        </Box>
                    </AccordionDetails>
                </Accordion>
            </Box>
        </>
    )
}

export default DefineTrackerForm