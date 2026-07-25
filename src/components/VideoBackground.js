// import React from 'react'
// import { useEffect } from 'react';
// import { options } from "../utils/constants";
// import { useState } from 'react';
// import { addTrailerVideo } from '../utils/movieSlice';
import useMovieTrailer from '../hooks/useMovieTrailer'; 
import { useDispatch, useSelector } from 'react-redux';

const VideoBackground = ({movieid}) => {

  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);

  useMovieTrailer(movieid);

  // const dispatch = useDispatch();

//      // fetch trailer vieo background from TMDB API and display it as background video

//      const getMovieVideos = async () => {
//       const data = await fetch(
//   `https://api.themoviedb.org/3/movie/${movieid}/videos`,
//   options
// );

//       const json = await data.json();
//       console.log(json);

//       const filterData = json.results.filter((video) => video.type === "Trailer");

//       const trailer = filterData.length? filterData[0] : json.results[0];
//       dispatch(addTrailerVideo(trailer));
//      };
//      useEffect(() => {
//       getMovieVideos();
//      }, []);
 
return (
 <div className="w-screen">
  <iframe
    className="w-screen aspect-video"
    src="https://www.youtube.com/embed/hXzcyx9V0xw?autoplay=1&mute=1&playsinline=1"
    title="YouTube video player"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  ></iframe>
</div>
  )
}

export default VideoBackground;

