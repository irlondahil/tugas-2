// src/components/HeroSection.jsx
function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 text-white">
      <div className="font-bebas text-7xl sm:text-4xl text-amber-500 leading-none">
        <div>CHRONOS</div>
        <div>LETTERBOUND</div>
      </div>
      <div className="text-sm text-gray-400 mt-2 mb-4">
        © & T. 2024, © 2016, Datr Inc. Demo
      </div>
      <p className="text-gray-300 max-w-2xl mb-6 leading-relaxed">
        Showing examples only representative fonts from a creative edition using default settings — meaning existing screen layouts (horizontal material).
      </p>
      <div className="flex gap-4">
        <button className="bg-amber-600 hover:bg-amber-700 px-5 py-2 rounded-lg font-medium flex items-center gap-2">
          📖 Print Details
        </button>
        <button className="bg-gray-700 hover:bg-gray-600 px-5 py-2 rounded-lg font-medium flex items-center gap-2">
          📷 Watchlist
        </button>
      </div>
    </section>
  );
}

export default HeroSection;