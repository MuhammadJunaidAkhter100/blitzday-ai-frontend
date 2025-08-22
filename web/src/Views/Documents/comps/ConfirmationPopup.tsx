import {
    Typography,
    Button,
    Dialog,
    DialogContent,
    DialogActions
} from '@mui/material';

interface Props {
    open: string | boolean,
    handleClose: any
}

const ConfirmationPopup = ({ open, handleClose }: Props) => {

    return (
        <>
            <Dialog
                fullWidth={true}
                maxWidth={'xs'}
                open={Boolean(open)}
                onClose={handleClose}
                PaperProps={{
                    sx: {
                        bgcolor: 'background.paper',
                        borderRadius: 3,
                        border: 1,
                        borderColor: 'text.primary'
                    }
                }}
            >
                <DialogContent
                    sx={{
                        textAlign: 'center',
                        py: 5,
                        px: 3,
                    }}
                >
                    <Typography
                        variant='h5'
                        fontWeight={'bold'}
                        marginBottom={3}
                    >
                        Confirm delete
                    </Typography>
                    <Typography
                        color={'text.secondary'}
                    >
                        Are you sure you want to delete<br />“Doc name”
                    </Typography>
                </DialogContent>
                <DialogActions
                    sx={{
                        px: 3,
                        pb: 3,
                        gap: 1,
                    }}
                >
                    <Button
                        fullWidth
                        variant='outlined'
                        size='large'
                        onClick={handleClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        fullWidth
                        variant='contained'
                        size='large'
                        onClick={handleClose}
                    >
                        {'Delete'}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default ConfirmationPopup
