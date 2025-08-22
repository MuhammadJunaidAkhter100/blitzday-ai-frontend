import { TextField, Select, styled, MenuItem, FormControl, InputLabel } from "@mui/material";

export const CustomTextField = styled(TextField)(({ theme }) => ({

    'fieldset': {
        top: 0,
        borderColor: '#1E2330',

        'legend': {
            display: 'none',
        }
    },
    '.MuiInputBase-root': {

        backgroundColor: '#1E2330',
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

export const CustomSelect = styled(Select)(({ theme }) => ({
    'fieldset': {
        top: 0,
        borderColor: '#181A1F',
        'legend': {
            display: 'none',
        },
    },
    '& .MuiSelect-select': {
        backgroundColor: '#181A1F',
        gap: '8px',
        fontSize: '14px',
        fontWeight: 500,
        color: '#DAFDFF'
    },
    '.MuiSelect-icon': {
        color: '#DAFDFF',
    },
    '.MuiSelect-select': {
        '&:focus': {
            backgroundColor: '#181A1F',
        },
    },
}));

export const CustomSelectField = ({ label, options, placeholder, ...props }: any) => (
    <FormControl variant="outlined" fullWidth>
        <InputLabel>{label}</InputLabel>
        <CustomSelect
            label={label}
            {...props}
        >
            {options.map((option: any) => (
                <MenuItem key={option.value} value={option.value} sx={{color:"#DAFDFF", fontSize:"20px", fontWeight:"400"}}>
                    {option.label}
                </MenuItem>
            ))}
        </CustomSelect>
    </FormControl>
);

export const CustomTextFieldWithAdornment = ({ startAdornment, ...props }: any) => (
    <CustomTextField
        InputProps={{
            startAdornment: startAdornment,
        }}
        {...props}
    />
);

