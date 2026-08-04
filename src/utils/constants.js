export const IMG_CDN_URL = "https://image.tmdb.org/t/p/w500";

export const NOW_PLAYING_API =
  "https://api.themoviedb.org/3/movie/now_playing";

export const TOP_RATED_API =
  "https://api.themoviedb.org/3/movie/top_rated";

export const UPCOMING_API =
  "https://api.themoviedb.org/3/movie/upcoming?page=1";

export const TRENDING_API =
  "https://api.themoviedb.org/3/trending/movie/day";

export const ACTION_API =
  "https://api.themoviedb.org/3/discover/movie?with_genres=28&page=1";

export const COMEDY_API =
  "https://api.themoviedb.org/3/discover/movie?with_genres=35&page=1";

export const HORROR_API =
  "https://api.themoviedb.org/3/discover/movie?with_genres=27&page=1";

export const ROMANCE_API =
  "https://api.themoviedb.org/3/discover/movie?with_genres=10749&page=1";

export const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MWI2YWFlZTA0MjdiZjUyM2YxMWI2MDBiMGFmMTk4NSIsIm5iZiI6MTc4NDIxNzA5OS41OTM5OTk5LCJzdWIiOiI2YTU4ZmUwYjM2NTdlNmZjNTFjM2FlOTQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Td24Lt9F0gjbWOMqGvOhgMCo6hjwXorLE3bTX4_DTKg",
  },
};

export const SUPPORTED_LANGUAGES = [
  {identifier: "english", name: "English"}, 
  {identifier: "hindi", name: "Hindi"}, 
  {identifier: "spanish", name: "Spanish"}
];