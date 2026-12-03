
import { useSearchStore } from "../searchStore";

export default function SearchForm() {
    const query = useSearchStore((state) => state.query);
    const setQuery = useSearchStore((state) => state.setQuery);
    

    return (
        <form
            className="flex items-center"
            onSubmit={(e) => {
                e.preventDefault();
                setQuery(query);
            }}
        >
            <input
                className="border border-gray-300 rounded-md py-2 px-4 "
                placeholder="Search..."
                value={query}
                onChange={(e) => {
                    setQuery(e.target.value)
                }}
            />
            <button
                type="submit"
                className="bg-white text-blue-700 flex items-center gap-2 border border-blue-700 rounded-md py-2 px-4 ml-2"
            >
                <img
                    src="src/assets/globe.svg" alt="Search" />
                <p>Cari</p>
            </button>
        </form>
    )
}
