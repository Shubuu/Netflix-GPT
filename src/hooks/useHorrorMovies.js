import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { options, HORROR_API } from "../utils/constants";
import { addHorrorMovies } from "../utils/movieSlice";

const useHorrorMovies = () => {
  const dispatch = useDispatch();

  const getHorrorMovies = async () => {
    const data = await fetch(HORROR_API, options);
    const json = await data.json();
    dispatch(addHorrorMovies(json.results));
  };

  useEffect(() => {
    getHorrorMovies();
  }, []);
};

export default useHorrorMovies;