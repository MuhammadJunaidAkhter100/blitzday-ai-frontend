"use client"
import { useRouter } from "next/navigation";
import {
    Box,
    Typography,
    IconButton,
    Stack,
    Grid,
} from "@mui/material"
import {
    ArrowBack
} from '@mui/icons-material';

interface Props {
    pageTitle: string
}

const Header = ({ pageTitle }: Props) => {
    const router = useRouter();
    return (
        <>
            <Box
                sx={{
                    bgcolor: 'background.paper',
                    py: 2,
                    pr: 3,
                    pl: 2,
                    borderBottom: 1,
                    borderColor: '#1A1E28',
                }}
            >
                <Grid container spacing={4}>
                    <Grid item xs={12} container alignItems={'center'}>
                        <Stack
                            direction="row"
                            spacing={2}
                            alignItems={'center'}
                        >
                            <IconButton
                                onClick={() => router.back()}
                                sx={{
                                    fontSize: 24,
                                }}
                            >
                                <ArrowBack
                                    fontSize="inherit"
                                />
                            </IconButton>
                            <Typography
                                variant="h5"
                                sx={{
                                    lineHeight: 1,
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                {pageTitle}
                            </Typography>
                        </Stack>
                    </Grid>
                </Grid>
            </Box>
        </>
    )
}

export default Header
