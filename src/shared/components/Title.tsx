import { Typography } from '@mui/material'

export default function Title() {
    return (
        <div className=" bg-black/20 px-12 md:px-32 py-2">
            <Typography
                component="p"
                sx={{
                    color: 'white',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    '@media (min-width: 768px)': {
                        fontSize: '1.875rem',
                    },
                }}
            >
                RECIPE EDITOR
            </Typography>
        </div>
    )
}
