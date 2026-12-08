import { Box, Typography } from '@mui/material'

export default function Title() {
    return (
        <Box
            sx={{
                backgroundColor: 'rgba(0, 0, 0, 0.2)',
                px: 6,
                py: 1,
                '@media (min-width: 768px)': {
                    px: 16,
                },
            }}
        >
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
        </Box>
    )
}
