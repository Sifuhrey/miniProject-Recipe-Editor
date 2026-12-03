import { useState } from 'react'
import { useSearchStore } from '../model/searchStore'
import globeIcon from '../assets/globe.svg'

export default function SearchForm() {
    const setQuery = useSearchStore((state) => state.setQuery)
    const [localQuery, setLocalQuery] = useState('')

    return (
        <form
            className="flex items-center"
            onSubmit={(e) => {
                e.preventDefault()
                setQuery(localQuery)
            }}
        >
            <input
                className="border border-gray-300 rounded-md py-2 px-4 "
                placeholder="Search..."
                value={localQuery}
                onChange={(e) => {
                    setLocalQuery(e.target.value)
                }}
            />
            <button
                type="submit"
                className="bg-white text-blue-700 flex items-center gap-2 border border-blue-700 rounded-md py-2 px-4 ml-2"
            >
                <img src={globeIcon} alt="Search" />
                <p>Cari</p>
            </button>
        </form>
    )
}
