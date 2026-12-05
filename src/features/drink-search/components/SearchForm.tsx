import { useState } from 'react'
import LanguageIcon from '@mui/icons-material/Language'
import { useSearchStore } from '../model/searchStore'
import Button from '@mui/material/Button'
import { TextField } from '@mui/material'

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

            {/* <button
                type="submit"
                className="bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 duration-300 hover:text-white flex max-md:w-full items-center max-md:justify-center transition gap-2 border border-blue-700 hover:bg-blue-700 dark:hover:bg-blue-700 rounded-md py-2  px-4 ml-2"
            >
                <img src={globeIcon} alt="Search" />
                <p>Cari</p>
            </button> */}
            <Button variant="contained" type="submit">
                <LanguageIcon className="mr-2" />
                Cari
            </Button>
        </form>
    )
}
