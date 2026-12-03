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
                className="border border-gray-300 rounded-md py-2 max-md:w-full px-4 "
                placeholder="Search..."
                value={localQuery}
                onChange={(e) => {
                    setLocalQuery(e.target.value)
                }}
            />
            <button
                type="submit"
                className="bg-white text-blue-700 hover:text-white flex max-md:w-full items-center max-md:justify-center transition gap-2 border hover:bg-blue-700 border-blue-700 rounded-md py-2 px-4 ml-2"
            >
                <img src={globeIcon} alt="Search" />
                <p>Cari</p>
            </button>
        </form>
    )
}
