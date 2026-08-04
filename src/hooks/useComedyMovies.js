import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { options, COMEDY_API } from "../utils/constants";
import { addComedyMovies } from "../utils/movieSlice";

const useComedyMovies = () => {
  const dispatch = useDispatch();

  const getComedyMovies = async () => {
    const data = await fetch(COMEDY_API, options);
    const json = await data.json();
    dispatch(addComedyMovies(json.results));
  };

  useEffect(() => {
    getComedyMovies();
  }, []);
};

export default useComedyMovies;