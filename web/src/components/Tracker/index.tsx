import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Box, Button, Table, TableBody, TableContainer, TableRow, Typography, Grid } from '@mui/material';
import { TableHead, HeaderCell, BodyCell } from '../Dashboard/comps/TableStyles';
import { useRouter } from 'next/navigation';
import Header from '../MainLayout/Header';
import { getAllTagDetails } from '@/utils/http';
import { TOASTCONFIGURATION } from '@/utils/constants';
import { formatDateTime, truncateText } from '@/utils/methods';
import AddIcon from '@mui/icons-material/Add';

const TagsTable = ({ }: any) => {
    const router = useRouter();
    const [tags, setTags] = useState([]);
    useEffect(() => {
        getAllTags();
    }, [])
    const getAllTags = async () => {
        const { data, error }: any = await getAllTagDetails();
        if (data) {
            data?.trackers?.map((item: any) => {
                const dateTime = formatDateTime(new Date(item?.time || new Date()));
                item.name = truncateText(item?.name, 20);
                item.date = dateTime.date;
                item.time = dateTime.time;
            })
            setTags(data?.trackers);
        } else if (error) {
            toast.error("Error in getting tag details", TOASTCONFIGURATION);
        }
    }

    return (
        <>
            <ToastContainer />
            <Header />
            <Grid container spacing={2} display={'flex'} justifyContent={'center'}>
                <Grid item xs={7.5}>
                <Box sx={{height:"calc(100vh - 100px)", overflowY:"scroll", OverflowY:"hidden", padding:"10px"}}> 
                <Box sx={{ mt: 3, width: '100%', textAlign:"right" }}>
                        <Button
                            variant='contained'
                            type='submit'
                            startIcon={<AddIcon/>}
                            sx={{
                                height: '40px',
                                minHeight:"40px",
                                minWidth:"140px",
                                backgroundColor: "#5D22FE",
                                borderRadius: "8px",
                                color: "#DAFDFF",
                                paddingInline:"12px",
                                fontSize:"13px !important"                         
                            }}
                            onClick={() => router.replace("/tracker/new")}
                        >
                            Add New Tracker
                        </Button>
                    </Box>
                    <TableContainer sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                        <Table sx={{
                            borderCollapse: 'separate',
                            borderSpacing: '0px 16px'
                        }}
                            aria-label="call recordings"
                        >
                            <TableHead>
                                <TableRow>
                                    {['Name', 'Date', 'Time'].map((item, i) => (
                                        <HeaderCell key={i}>{item}</HeaderCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tags?.length === 0 ? (
                                    <TableRow>
                                        <BodyCell colSpan={6} align="center">
                                            <h3>No tags to show</h3>
                                        </BodyCell>
                                    </TableRow>
                                ) : (
                                    tags?.map((tag: any, index: number) => (
                                        <TableRow  key={index} onClick={() => router.replace(`/tracker/${tag._id}`)} sx={{cursor:"pointer"}}>
                                            <BodyCell width={'60%'}>
                                                <p style={{ fontSize: "18px", fontWeight: "400", color: "#DAFDFF" }}>
                                                    {tag?.name || "-"}
                                                </p>
                                            </BodyCell>
                                            <BodyCell>{tag?.date || "-"}</BodyCell>
                                            <BodyCell>{tag?.time || "-"}</BodyCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
                </Grid>
            </Grid>

        </>
    );
}
export default TagsTable;