// src/components/MovieCard.jsx
function MovieCard({ title, year, rating, genre, poster }) {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 w-full min-w-0">
      <img src={poster} alt={title} className="w-full h-56 object-cover" />
      <div className="p-3">
        <h3 className="text-white font-bold text-sm truncate">{title}</h3>
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>{year}</span>
          <span className="text-yellow-500">★ {rating}</span>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {genre.map((g, idx) => (
            <span key={idx} className="text-[10px] bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded">
              {g}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
export default MovieCard;