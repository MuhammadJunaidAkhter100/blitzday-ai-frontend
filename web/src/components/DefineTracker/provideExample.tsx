

"use client"
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { Box, Grid, Typography, Avatar, InputAdornment, IconButton, Button } from "@mui/material"
import { Form } from 'antd';
import { CustomTextField } from './styles/index';
import { Add as AddIcon, Clear } from '@mui/icons-material';
import { toast } from 'react-toastify';
import { TOASTCONFIGURATION } from '@/utils/constants';
import DoneIcon from '@mui/icons-material/Done';
const ProvideExample = ({ data, setData, setStep, step }: any) => {
    console.log(step)
    const [isExpanded, setIsExpanded] = React.useState<any>(false);
    const [textFields, setTextFields] = React.useState<any>([0, 1, 2])

    React.useEffect(() => {
        if (step === 1) {
            setIsExpanded("panel2");
        }
    }, [step])

    const handleChange = (panel: any) => (event: any, expanded: any) => {
        if (step === 1) {
            setIsExpanded(expanded ? panel : false);
        }
    };

    const handleClear = (index: any) => {
        if (textFields?.length === 3) {
            toast.error("Atleast 3 examples are required", TOASTCONFIGURATION);
            return;
        }

        if (index > -1 && index < textFields?.length) {
            textFields?.splice(index, 1);
        }
        setTextFields([...(textFields || [])])
    }

    const onFinishHandler = (values: any) => {
        const examples = Object.values(values);
        setData({ ...data, examples })
        setStep(2);
        setIsExpanded(false);
    }

    return (
        <>
            <Box sx={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "Center", mt: 2 }} >
                <Accordion sx={{ width: "700px" }} expanded={isExpanded === 'panel2'} onChange={handleChange('panel2')}>
                    <AccordionSummary
                        expandIcon={null}
                        aria-controls="panel1-content"
                        id="panel1-header"
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{
                                bgcolor: step === 1 ? "#5D22FE" : (step >= 2 ? "#0ECE94" : "transparent"),
                                border: step >= 2 ? "unset" : "2px solid #5D22FE",
                                mr: "10px",
                                color: "#DAFDFF",
                                fontSize: "24",
                                width: "51px",
                                height: "51px"
                            }}>
                                {step >= 2 ? <DoneIcon fontSize='small' /> : 2}
                            </Avatar>

                            <Typography sx={{ fontSize: "24px", fontWeight: "100" }}
                            > Provide Examples</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ width: "100%" }} >
                        <p style={{ fontSize: "14px", fontWeight: "400", color: "#6D7894" }}>Using these sentences. we’ll create a dataset of similar sentences for training</p>
                        <Box sx={{ mt: 2 }}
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
                                    {textFields?.map((item: any, index: number) => {
                                        return <Grid item xs={12} key={index}>
                                            <Form.Item
                                                name={`example${index + 1}`}
                                                rules={[{ required: true, message: `Example #${index + 1} is required` }]}
                                            >
                                                <CustomTextField
                                                    fullWidth
                                                    variant="outlined"
                                                    placeholder={`Example # ${item + 1}`}
                                                    InputProps={{
                                                        endAdornment: (
                                                            <InputAdornment position="end">
                                                                <IconButton onClick={() => handleClear(index)}>
                                                                    <Clear sx={{ color: "rgb(93, 34, 254)", width: 24, height: 24 }} />
                                                                </IconButton>
                                                            </InputAdornment>
                                                        ),
                                                    }}
                                                />
                                            </Form.Item>
                                        </Grid>
                                    })}

                                    <Grid item xs={12}>
                                        <Button
                                            variant='contained'
                                            style={{
                                                width: "100%",
                                                height: "48px",
                                                borderRadius: "8px",
                                                fontSize: "20px",
                                                backgroundColor: "#5D22FE",
                                                color: "#DAFDFF",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",

                                            }}
                                            onClick={() => {
                                                setTextFields([...textFields, textFields?.length])
                                            }}
                                        >
                                            <AddIcon style={{ marginRight: "8px" }} />
                                            Add Input Field
                                        </Button>

                                    </Grid>
                                    <Grid item xs={12} sx={{ mt: 2, textAlign: "right" }}>
                                        <Button
                                            variant="contained"
                                            type='submit'
                                            style={{
                                                height: '48px',
                                                width: "91px",
                                                backgroundColor: "#5D22FE",
                                                borderRadius: "8px",
                                                color: "#DAFDFF",

                                            }}
                                        >
                                            Next</Button>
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
export default ProvideExample