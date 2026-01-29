function Categories({ categories, setQuery, setCurrentPage }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => {
            setQuery(cat)
            setCurrentPage(1)
          }}
          className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-[#FF7ED4]/30 text-[#FFB5DA] hover:bg-[#FF3EA5] hover:text-white transition"
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

export default Categories
