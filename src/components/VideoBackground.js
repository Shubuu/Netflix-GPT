import useMovieTrailer from "../hooks/useMovieTrailer";
import { useSelector } from "react-redux";

const VideoBackground = ({ movieid }) => {
  useMovieTrailer(movieid);

  const trailerVideo = useSelector(
    (store) => store.movies?.trailerVideo
  );

  if (!trailerVideo) return null;

  return (
    <div className="relative w-full aspect-video overflow-hidden">
      <iframe
        className="absolute top-0 left-0 w-full h-full"
        src={
          "https://www.youtube.com/embed/" +
          trailerVideo.key +
          "?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&loop=1&playlist=" +
          trailerVideo.key
        }
        title="Trailer"
        frameBorder="0"
        allow="autoplay; encrypted-media"
      ></iframe>
    </div>
  );
};

export default VideoBackground;