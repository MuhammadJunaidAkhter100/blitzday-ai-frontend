"use client"
import { Box } from "@mui/material";
import Header from "./Header";
import Footer from "./Footer";
import ChatBot from "./ChatBot";
import Index from "../Authentication/Index";
import Dashboard from "../Dashboard";
import LiveTranscript from "../LiveTranscript";
import DefineTracker from "../DefineTracker";
type Props = {
    children: React.ReactNode
}

const MainLayout = ({ children }: Props) => {
    return (
        <Box
            id="main-wrapper"
            sx={{
                bgcolor: 'background.default',
            }}
        >
            {children}
            {/* <DefineTracker/> */}
        </Box>
    )
}

export default MainLayout
