import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    // Fond gradient pour toute l'application et hauteur minimale
    <div className="min-h-screen bg-gradient-to-r from-purple-100 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      
      {/* Titre de l'application */}
      <h1 className="text-4xl font-extrabold text-center text-purple-700 dark:text-purple-300 my-8">
        🎬 Application Films
      </h1>

      {/* Routes principales */}
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </div>
  );
}

export default App;
