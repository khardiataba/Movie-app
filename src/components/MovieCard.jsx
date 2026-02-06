import { Link } from "react-router-dom";

// Composant pour afficher les informations d'un film
function MovieCard({ movie }) {
  const { id, title, description, posterURL, rating } = movie;

  const defaultPoster =
    "https://m.media-amazon.com/images/I/51s+LkGfY-L._AC_SY679_.jpg";

  return (
    <Link to={`/movie/${id}`}>
      <div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm cursor-pointer hover:scale-105 transition dark:bg-gray-800 dark:border-gray-700">
        
        <img
          className="p-4 rounded-t-lg w-full object-cover h-64"
          src={posterURL || defaultPoster}
          alt={title}
        />

        <div className="px-5 pb-5">
          <h5 className="text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h5>

          <p className="text-gray-700 dark:text-gray-300 text-sm mt-1 mb-3">
            {description}
          </p>

          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className={`w-4 h-4 ${
                  star <= rating ? "text-yellow-400" : "text-gray-300"
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.488 6.91l6.564-.955L10 0l2.948 5.955 6.564.955-4.757 4.635 1.123 6.545z" />
              </svg>
            ))}
            <span className="ml-2 text-sm font-medium">{rating}.0</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
