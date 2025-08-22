import { Stack } from '@mui/material';
import Header from "../../Views/Documents/Header";
import UploadedDocuments from "../../Views/Documents/UploadedDocuments";
import NoDocuments from "../../Views/Documents/NoDocuments";


const Documents = () => {

    return (
        <Stack sx={{ height: '100svh', fontSize: 16 }}>
            <Header
                pageTitle={'My Documents'}
            />
            {true ? (
                <UploadedDocuments />
            ) : (
                <NoDocuments />
            )}
        </Stack>
    )
}

export default Documents
