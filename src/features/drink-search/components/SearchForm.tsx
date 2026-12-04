import { useState } from 'react'
import globeIcon from '../assets/globe.svg'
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
            <input
                className="bg-white dark:bg-slate-800 transition duration-500 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 border border-gray-300 dark:border-slate-600 rounded-md shadow-blue-500/50 py-2 max-md:w-full px-4 "
                placeholder="Search..."
                value={localQuery}
                onChange={(e) => {
                    setLocalQuery(e.target.value)
                }}
            />
            <button
                type="submit"
                className="bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 duration-300 hover:text-white flex max-md:w-full items-center max-md:justify-center transition gap-2 border border-blue-700 hover:bg-blue-700 dark:hover:bg-blue-700 rounded-md py-2  px-4 ml-2"
            >
                <img src={globeIcon} alt="Search" />
                <p>Cari</p>
            </button>
        </form>
    )
}
