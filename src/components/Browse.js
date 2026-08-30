import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import GptSearch from "./GptSearch";
import { useSelector } from "react-redux";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useTrendingMovies from "../hooks/useTrendingMovies";
import useActionMovies from "../hooks/useActionMovies";
import useComedyMovies from "../hooks/useComedyMovies";
import useHorrorMovies from "../hooks/useHorrorMovies";
import useRomanceMovies from "../hooks/useRomanceMovies";

const Browse = () => {
  useNowPlayingMovies();
  useTopRatedMovies();
  useTrendingMovies();
  useActionMovies();
  useComedyMovies();
  useHorrorMovies();
  useRomanceMovies();

  const showGptSearch = useSelector(
    (store) => store.gpt.showGptSearch
  );


  return (
  <div>
    <Header />

    {showGptSearch ? (
      <GptSearch />
    ) : (
      <>
        <MainContainer />
        <SecondaryContainer />
      </>
    )}
  </div>
)};

export default Browse;