function SearchBar({ query, setQuery, setCurrentPage, inputRef }) {
  return (
    <div className="flex justify-center">
      <div className="flex gap-4 w-full max-w-2xl">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && setCurrentPage(1)}
          placeholder="Search images..."
          className="flex-1 bg-white/10 backdrop-blur-md border border-[#FF7ED4]/40 px-5 py-3 rounded-2xl outline-none text-white placeholder-[#FFB5DA] focus:ring-2 focus:ring-[#FF3EA5]"
        />
        <button
          onClick={() => setCurrentPage(1)}
          className="bg-[#FF3EA5] hover:bg-[#FF7ED4] text-white px-6 rounded-2xl font-semibold transition shadow-lg shadow-pink-500/40"
        >
          Search
        </button>
      </div>
    </div>
  )
}

export default SearchBar
