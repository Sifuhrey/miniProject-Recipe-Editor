import LanguageIcon from '@mui/icons-material/Language'
import { Box, TextField } from '@mui/material'
import Button from '@mui/material/Button'
import { useState } from 'react'
import { useAppDispatch } from '../../../app/hooks'
import { setQuery } from '../model/SearchSlice'

export default function SearchForm() {
    const dispatch = useAppDispatch()
    const [localQuery, setLocalQuery] = useState('')

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault()
                dispatch(setQuery(localQuery))
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                    alignItems: 'center',
                    '@media (min-width: 48rem)': {
                        flexDirection: 'row',
                    },
                }}
            >
                <TextField
                    label="Drink Name"
                    placeholder="Search..."
                    value={localQuery}
                    onChange={(e) => {
                        setLocalQuery(e.target.value)
                    }}
                />
                <Button variant="contained" type="submit">
                    <LanguageIcon sx={{ mr: 2 }} />
                    Search
                </Button>
            </Box>
        </form>
    )
}
