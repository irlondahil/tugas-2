function Navbar() {
  return (
    <nav className="bg-slate-900 text-gray-600 py-5 px-8 font-inter fixed w-full top-0 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-x-8">
          <div className="flex items-center gap-x-2">
            <div className="bg-amber-600 w-3 h-3 rounded-full"></div>
            <span className="font-bebas text-white text-2xl">SINEMATA</span>
          </div>
          <div className="navlinks text-sm flex gap-x-7">
            <a href="/" className="text-white">Home</a>
            <a href="/">Browse</a>
            <a href="/">Watchlist</a>
            <a href="/">My Reviews</a>
          </div>
        </div>
        <div className="flex items-center gap-x-6">
          <input
            type="text"
            placeholder="Search films..."
            className="text-sm bg-slate-800 py-2 px-4 text-gray-500 rounded-lg"
          />
          <span className="text-sm font-bold bg-amber-600 px-4 py-3 rounded-full text-slate-800">A</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;