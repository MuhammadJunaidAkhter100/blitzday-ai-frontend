import { TextField, styled } from "@mui/material"

export const CustomTextField = styled(TextField)(({ theme }) => ({

    'fieldset': {
        top: 0,
        borderColor: '#181A1F',

        'legend': {
            display: 'none',
        }
    },
    '.MuiInputBase-root': {

        backgroundColor: '#181A1F',
        height: '48px',
        padding: '8px 14px 8px 14px',
        gap: '8px',
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '16.94px',
        textAlign: 'left',
        color: '#DAFDFF',
        '&:hover': {
            'fieldset': {
                borderColor: '#1A1E28',
            }
            ,
            height: "48px"
        },
        '&.Mui-focused': {
            'fieldset': {
                borderColor: theme.palette.primary.main,
            }
        },
        'input::placeholder': {
            // fontFamily: 'Inter',
            fontSize: '14px',
            fontWeight: 500,
            lineHeight: '16.94px',
            textAlign: 'left',
            color: '#6C757D',
        },

    }
}));

export const CustomTextFieldWithAdornment = ({ startAdornment, ...props }: any) => (
    <CustomTextField
        InputProps={{
            startAdornment: startAdornment,
        }}
        {...props}
    />
);

