"use client"
import { Box, Stack, Grid } from "@mui/material";
import UploadFile from "./comps/UploadFile";
import DocumentListView from "./comps/DocumentListView";

const UploadedDocuments = () => {

    return (
        <Box
            sx={{
                flexGrow: 1,
                pt: 6,
                px: {
                    sm: 6,
                    md: 8,
                    lg: 12
                }
            }}
        >
            <Stack
                direction={'row'}
                sx={{
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    mb: 3,
                }}
            >
                <UploadFile />
            </Stack>
            <Box
                sx={{
                    height: 'calc(100vh - 230px)',
                    overflow: 'auto',
                }}
            >
                <Grid
                    container
                    spacing={[4, 3]}
                    sx={{
                        pb: 4,
                    }}
                >
                    <Grid item xs={12} md={6} lg={4}>
                        <DocumentListView />
                    </Grid>
                </Grid>
            </Box>
        </Box>
    )
}

export default UploadedDocuments
