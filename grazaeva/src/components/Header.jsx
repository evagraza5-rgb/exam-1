function Header() {
  return (
    <div className="flex items-center justify-between pt-8">
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FF3EA5] to-[#FF7ED4] flex items-center justify-center font-bold text-white shadow-lg shadow-pink-500/40">
          EG
        </div>

        <div>
          <p className="text-xs tracking-widest text-[#FFB5DA]">NIGPICS</p>
          <h2 className="font-semibold text-lg">Graza, Eva</h2>
        </div>
      </div>

      <button className="px-5 py-2 rounded-full bg-[#FF3EA5] hover:bg-[#FF7ED4] text-white font-medium transition shadow-md shadow-pink-500/40">
        Collections
      </button>
    </div>
  )
}

export default Header
