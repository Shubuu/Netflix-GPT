import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { options, ROMANCE_API } from "../utils/constants";
import { addRomanceMovies } from "../utils/movieSlice";

const useRomanceMovies = () => {
  const dispatch = useDispatch();

  const getRomanceMovies = async () => {
    const data = await fetch(ROMANCE_API, options);
    const json = await data.json();
    dispatch(addRomanceMovies(json.results));
  };

  useEffect(() => {
    getRomanceMovies();
  }, []);
};

export default useRomanceMovies;