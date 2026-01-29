function Pagination({ currentPage, setCurrentPage, totalPages }) {
  return (
    <div className="flex justify-center gap-4 pt-6">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage((p) => p - 1)}
        className="px-4 py-2 rounded-lg bg-white/10 border border-[#FF7ED4]/30 text-[#FFB5DA] hover:bg-[#FF3EA5] hover:text-white transition disabled:opacity-30"
      >
        Prev
      </button>

      <span className="text-[#FFB5DA] font-medium">
        {currentPage} / {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage((p) => p + 1)}
        className="px-4 py-2 rounded-lg bg-white/10 border border-[#FF7ED4]/30 text-[#FFB5DA] hover:bg-[#FF3EA5] hover:text-white transition disabled:opacity-30"
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
