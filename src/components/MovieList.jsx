// MovieList.jsx
import { useState } from "react";
import MovieCard from "./MovieCard";

function MovieList() {
  // État pour stocker les films
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "Un voleur qui infiltre les rêves pour voler des secrets.",
      posterURL: "/Inception.jpeg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      id: 2,
      title: "Interstellar",
      description: "Un voyage interstellaire pour sauver l'humanité.",
      posterURL: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
    {
      id: 3,
      title: "The Dark Knight",
      description: "Batman affronte le Joker dans Gotham City.",
      posterURL: "/The Dark Knight.webp",
      rating: 5,
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY",
    },
  ]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
