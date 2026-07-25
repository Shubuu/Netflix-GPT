import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addTrailerVideo } from "../utils/movieSlice";
import { options } from "../utils/constants";

const useMovieTrailer = (movieid) => {
  const dispatch = useDispatch();

  const getMoviesVideos = async () => {
    const data = await fetch(
      `https://api.themoviedb.org/3/movie/${movieid}/videos?language=en-US`,
      options
    );

    const json = await data.json();

    const filterData = json.results.filter(
      (video) => video.type === "Trailer"
    );

    const trailer =
      filterData.length ? filterData[0] : json.results[0];

    dispatch(addTrailerVideo(trailer));
  };

  useEffect(() => {
    getMoviesVideos();
  }, [movieid]);
};

export default useMovieTrailer;