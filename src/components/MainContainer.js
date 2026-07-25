import { useSelector } from "react-redux";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);

  if (!movies || movies.length === 0) {
    return null;
  }

  const mainMovie = movies[0];

  const {original_title, overview, id} = mainMovie;

  return (
    <div>
      <VideoTitle
        title={mainMovie.original_title} overview={mainMovie.overview}
      />
      <VideoBackground movieid={id} />
    </div>
  );
};

export default MainContainer;