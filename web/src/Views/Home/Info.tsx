"use client"
import {
    Box,
    Stack,
    Typography,
    Button,
    Grid,
} from "@mui/material";
import Container from "@/components/Container";

const Info = () => {
    return (
        <Box sx={{
            py: {
                xs: '32px',
                md: '52px',
                lg: '120px',
            },
        }}>
            <Container>
                <Grid container spacing={5}>
                    <Grid item xs={12} lg={6}>
                        <Stack gap={3} sx={{ height: '100%', justifyContent: 'center' }}>
                            <Typography
                                variant="h3"
                                fontSize={40}
                                fontWeight={600}
                            >
                                <span style={{ color: '#5D22FE' }}>84%</span> of Sales training is forgotten<br />
                                after 90 days
                            </Typography>
                            <Typography
                                variant="h5"
                                color={'text.secondary'}
                            >
                                This coupled with an increasingly complex
                                product portfolio and a myriad of use cases, no
                                wonder, new reps take 3 months to 6 months to
                                ramp up.
                            </Typography>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} lg={6} sx={{ textAlign: 'center' }}>
                        <Box
                            component={'img'}
                            src="/info/new-sales-rep.jpg"
                            sx={{
                                width: '80%',
                                height: 'auto',
                                borderRadius: 3,
                                border: 2,
                                borderColor: 'divider',
                                boxShadow: `0 0 80px rgba(93, 34, 254, 0.2)`,
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} lg={6} sx={{ textAlign: 'center' }}>
                        <Box
                            component={'img'}
                            src="/info/cisco-ips.jpg"
                            sx={{
                                width: '80%',
                                height: 'auto',
                                borderRadius: 3,
                                border: 2,
                                borderColor: 'divider',
                                boxShadow: `0 0 80px rgba(93, 34, 254, 0.2)`,
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} lg={6}>
                        <Stack gap={3} sx={{ height: '100%', justifyContent: 'center' }}>
                            <Typography
                                variant="h3"
                                fontSize={40}
                                fontWeight={600}
                            >
                                <span style={{ color: '#5D22FE' }}>82%</span> of Buyers think that Sales reps
                                are unprepared
                            </Typography>
                            <Typography
                                variant="h5"
                                color={'text.secondary'}
                            >
                                Despite millions spent on sales training, it does not
                                prepare the new reps to handle real customer
                                conversations.
                            </Typography>
                        </Stack>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    )
}

export default Info
