

export default function SearchForm() {
  return (
      <form className="flex items-center">
          <input
              className="border border-gray-300 rounded-md py-2 px-4 "
              placeholder="Search..."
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
