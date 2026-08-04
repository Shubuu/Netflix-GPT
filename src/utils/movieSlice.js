import { createSlice } from "@reduxjs/toolkit";

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    nowPlayingMovies: null,
    topRatedMovies: null,
    trendingMovies: null,
    upcomingMovies: null,
    actionMovies: null,
    comedyMovies: null,
    horrorMovies: null,
    romanceMovies: null,
    trailerVideo: null,
  },
  reducers: {
    addNowPlayingMovies: (state, action) => {
      state.nowPlayingMovies = action.payload;
    },
    addTopRatedMovies: (state, action) => {
      state.topRatedMovies = action.payload;
    },
    addTrendingMovies: (state, action) => {
      state.trendingMovies = action.payload;
    },
    addUpcomingMovies: (state, action) => {
    state.upcomingMovies = action.payload;
   },
    addActionMovies: (state, action) => {
      state.actionMovies = action.payload;
    },
    addComedyMovies: (state, action) => {
      state.comedyMovies = action.payload;
    },
    addHorrorMovies: (state, action) => {
      state.horrorMovies = action.payload;
    },
    addRomanceMovies: (state, action) => {
      state.romanceMovies = action.payload;
    },
    addTrailerVideo: (state, action) => {
      state.trailerVideo = action.payload;
    },
  },
});

export const {
  addNowPlayingMovies,
  addTopRatedMovies,
  addTrendingMovies,
  addUpcomingMovies,
  addActionMovies,
  addComedyMovies,
  addHorrorMovies,
  addRomanceMovies,
  addTrailerVideo,
} = moviesSlice.actions;

export default moviesSlice.reducer;