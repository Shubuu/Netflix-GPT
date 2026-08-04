import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { options, ACTION_API } from "../utils/constants";
import { addActionMovies } from "../utils/movieSlice";

const useActionMovies = () => {
  const dispatch = useDispatch();

  const getActionMovies = async () => {
    const data = await fetch(ACTION_API, options);
    const json = await data.json();
    dispatch(addActionMovies(json.results));
  };

  useEffect(() => {
    getActionMovies();
  }, []);
};

export default useActionMovies;