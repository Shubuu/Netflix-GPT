import React from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  return (
    <div className="bg-black w-full h-full overflow-x-hidden">
      <MovieList title="Now Playing" movies={movies.nowPlayingMovies} />
      <MovieList title="Top Rated" movies={movies.topRatedMovies} />
      <MovieList title="Trending" movies={movies.trendingMovies} />
      <MovieList title="Upcoming" movies={movies.upcomingMovies} />
      <MovieList title="Action" movies={movies.actionMovies} />
      <MovieList title="Comedy" movies={movies.comedyMovies} />
      <MovieList title="Horror" movies={movies.horrorMovies} />
      <MovieList title="Romance" movies={movies.romanceMovies} />
    </div>
  );
};

export default SecondaryContainer;