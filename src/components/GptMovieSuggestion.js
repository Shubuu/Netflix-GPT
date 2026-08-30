import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const GptMovieSuggestions = () => {
  const { moviesResults, moviesNames } = useSelector(
    (store) => store.gpt
  );

  if (!moviesNames || !moviesResults) return null;

  // Take only the first TMDB result for each recommended movie
  const recommendedMovies = moviesResults
    .map((results) => results?.[0])
    .filter((movie) => movie);

  return (
    <div className="px-4">
      <MovieList
        title="Recommended Movies"
        movies={recommendedMovies}
      />
    </div>
  );
};

export default GptMovieSuggestions;