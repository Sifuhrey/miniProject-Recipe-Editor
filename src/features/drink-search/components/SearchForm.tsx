import LanguageIcon from '@mui/icons-material/Language'
import { TextField } from '@mui/material'
import Button from '@mui/material/Button'
import { useState } from 'react'
import { useSearchStore } from '../model/searchStore'

export default function SearchForm() {
    const setQuery = useSearchStore((state) => state.setQuery)
    const [localQuery, setLocalQuery] = useState('')

    return (
        <form
            className="flex md:flex-row flex-col gap-2 items-center"
            onSubmit={(e) => {
                e.preventDefault()
                setQuery(localQuery)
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
            <Button
                variant="contained"
                type="submit"
            >
                <LanguageIcon className="mr-2" />
                Search
            </Button>
        </form>
    )
}
