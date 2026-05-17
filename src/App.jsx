// App.jsx
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MovieCard from "./components/MovieCard";




 const movies = [
  { id: 1, title: "Interstellar", year: 2014, rating: 8.6, genre: ["Sci-Fi", "Drama"], poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MlNBJbrI.jpg" },
  { id: 2, title: "Inception", year: 2010, rating: 8.8, genre: ["Sci-Fi", "Action"], poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg" },
  { id: 3, title: "The Dark Knight", year: 2008, rating: 9.0, genre: ["Drama", "Crime"], poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id: 4, title: "Avengers: Endgame", year: 2019, rating: 8.4, genre: ["Action", "Sci-Fi"], poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
  { id: 5, title: "Spider-Man: No Way Home", year: 2021, rating: 8.2, genre: ["Action", "Adventure"], poster: "https://image.tmdb.org/t/p/w500/5weKu49pzJCt06OPpjvT80vsnOj.jpg" },
  { id: 6, title: "Joker", year: 2019, rating: 8.7, genre: ["Drama", "Thriller"], poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8EkxOUWQO61I2gJ.jpg" },
  { id: 7, title: "Parasite", year: 2019, rating: 8.6, genre: ["Drama", "Thriller"], poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
  { id: 8, title: "1917", year: 2019, rating: 8.3, genre: ["War", "Drama"], poster: "https://image.tmdb.org/t/p/w500/iZf0Kyr4X3LyUvBO0MFbS7FwYc.jpg" },
  { id: 9, title: "Ford v Ferrari", year: 2019, rating: 8.1, genre: ["Drama", "Action"], poster: "https://image.tmdb.org/t/p/w500/6ApDtO7xaWAfPqfi2IARXIzj8QS.jpg" },
  { id: 10, title: "The Irishman", year: 2019, rating: 7.9, genre: ["Drama", "Crime"], poster: "https://image.tmdb.org/t/p/w500/mCwObPdE8p3Fwqj4jqz4nq6Z8l.jpg" },
  { id: 11, title: "Once Upon a Time in Hollywood", year: 2019, rating: 7.6, genre: ["Comedy", "Drama"], poster: "https://image.tmdb.org/t/p/w500/8j58iEBw9pOXFD2L0nt0ZXeHviB.jpg" },
  { id: 12, title: "Knives Out", year: 2019, rating: 7.9, genre: ["Comedy", "Mystery"], poster: "https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg" },
  { id: 13, title: "The Lighthouse", year: 2019, rating: 7.4, genre: ["Horror", "Drama"], poster: "https://image.tmdb.org/t/p/w500/3Ef4pUJ2iU0gJX6uJ0c1bN0x0.jpg" }, // placeholder
  { id: 14, title: "Uncut Gems", year: 2019, rating: 7.4, genre: ["Crime", "Drama"], poster: "https://image.tmdb.org/t/p/w500/6Z2mF8Ee4gLQrKxZ1dF9eW0nX.jpg" },
];

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <main className="pt-24">
        <HeroSection />
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h2 className="text-3xl font-bebas text-white mb-6">TRENDING NOW</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {movies.map((movie) => (
              <MovieCard key={movie.id} {...movie} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;