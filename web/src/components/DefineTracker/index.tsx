"use client"
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Box } from "@mui/material"
import Header from "../../components/MainLayout/Header"
import AddIcon from '@mui/icons-material/Add';
import DefineTrackerForm from './defineTrackerForm';
import ProvideExample from './provideExample';
import ReviewTracker from './reviewTracker';
import TagSentences from './tagSentences';
import { ToastContainer } from 'react-toastify';
type FieldType = {
    email?: string;
    name?: string;
    password?: string;
    companyName?: string;
    confirm_passwored?: string;
    run_at_startup?: boolean;
};
const DefineTracker = () => {
    const [sentences, setSentences] = React.useState([]);
    const [step, setStep] = React.useState(0);
    const [data, setData] = React.useState({});

    return (
        <>
            <ToastContainer />
            <Header />
            <Box sx={{ mt: 4, mb: 2 }}>
                <DefineTrackerForm data={data} setData={setData} step={step} setStep={setStep} />
                <ProvideExample data={data} setData={setData} step={step} setStep={setStep} />
                <TagSentences sentences={sentences} setSentences={setSentences} step={step} setStep={setStep} data={data} />
                <ReviewTracker sentences={sentences} step={step} setStep={setStep} data={data} />
            </Box>
        </>

    );
}
export default DefineTracker