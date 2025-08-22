"use client"
import {
    Box,
    Stack,
    Typography,
    Button,
    Grid,
} from "@mui/material";
import Container from "@/components/Container";
import Video from "./Video";

const Hero: React.FC = () => {

    const scrollToBottom = () => {
        document?.body?.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" });
    };

    return (
        <Box sx={{
            py: {
                xs: '32px',
                md: '52px',
                lg: '120px',
            },
        }}>
            <Container>
                <Grid container spacing={3}>
                    <Grid item xs={12} lg={6}>
                        <Stack
                            gap={5.5}
                        >
                            <Typography
                                variant="h1"
                            >
                                Fine-Tune
                                <div style={{ color: '#5D22FE' }}>Conversations,</div>
                                Seal the Deal
                            </Typography>
                            <Typography
                                variant="h3"
                            >
                                <span style={{ color: '#5D22FE' }}>BlitzDay.AI</span> gives <span style={{ color: '#5D22FE' }}>live</span> recommendations based on Customer’s questions, enabling reps to tailor their pitch dynamically and close more deals.
                            </Typography>
                            <Stack
                                gap={4}
                                alignItems={'flex-start'}
                            >
                                <Button
                                    onClick={scrollToBottom}
                                    variant="contained"
                                >
                                    Schedule A demo
                                </Button>
                            </Stack>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                        {/* page video */}
                        <Video
                            fallbackUrl={'/thumbnail.png'}
                            url={'/blitzday-demo.mp4'}
                        />
                    </Grid>
                </Grid>
            </Container>
        </Box>
    )
}

export default Hero
