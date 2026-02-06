import { useParams, Link } from "react-router-dom";
import movies from "../data/movies"; // Utilisation directe de l'import

// Page de description et bande-annonce
function MovieDetails() {
  const { id } = useParams();

  // Cherche le film correspondant à l'id
  const movie = movies.find((m) => m.id === Number(id));

  // Si aucun film trouvé
  if (!movie) {
    return <p>Film introuvable</p>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Bouton retour */}
      <Link to="/" className="text-purple-600 font-semibold">
        ← Retour à l'accueil
      </Link>

      {/* Titre */}
      <h2 className="text-3xl font-bold mt-4">{movie.title}</h2>

      {/* Description */}
      <p className="mt-4 text-gray-700">{movie.description}</p>

      {/* Bande-annonce */}
      <iframe
        className="w-full h-96 mt-6 rounded-lg"
        src={movie.trailer}
        title={`${movie.title} Bande-annonce`}
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default MovieDetails;
