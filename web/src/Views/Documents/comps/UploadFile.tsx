import { Button } from "@mui/material"
import { styled } from '@mui/material/styles';

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

const UploadFile = () => {

    return (
        <Button
            component="label"
            variant="contained"
            size="large"
            sx={{
                py: 2.5,
                px: 5,
                minWidth: 300,
                borderRadius: 3,
                fontSize: 20,
            }}
        >
            Upload Document
            <VisuallyHiddenInput type="file" accept=".pdf, .txt, .docx, .pptx" onChange={(e) => { console.log('File', { e }) }} />
        </Button>
    )
}

export default UploadFile
