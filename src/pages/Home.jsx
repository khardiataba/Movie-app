import movies from "../data/movies";
import MovieCard from "../components/MovieCard";

/**
 * Page d'accueil
 * Affiche la liste des films
 */
export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        🎬 Movie App
      </h1>

      {/* Grille de films */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
