import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  if (!movies) return null;

  return (
    <div className="py-4">
      <h1 className="text-white text-2xl font-bold mb-4">
        {title}
      </h1>

      <div className="w-full flex overflow-x-auto no-scrollbar gap-4">
        {movies.slice(0, 10).map((movie) => (
          <MovieCard
            key={movie.id}
            posterPath={movie.poster_path}
          />
          
        ))}
      </div>
    </div>
  );
};

export default MovieList;