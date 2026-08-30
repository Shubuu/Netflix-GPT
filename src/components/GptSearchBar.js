import { useRef } from "react";
import { useSelector } from "react-redux";
import lang from "../utils/languageConstants";
import { useDispatch } from "react-redux";
import { addGptMovieResult } from "../utils/gptSlice";
import { options } from "../utils/constants";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const searchText = useRef(null);
  const langKey = useSelector((state) => state.config.lang);
     
 const searchMovieTMDB = async (movieName) => {
  const data = await fetch(
    "https://api.themoviedb.org/3/search/movie?query=" +
      encodeURIComponent(movieName),
    options
  );

  const json = await data.json();

  return json.results;
};

    const handleGptSearchClick = async () => {
  try {
    console.log("Step 1");

    const response = await fetch("http://127.0.0.1:5000/api/search", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    query: searchText.current.value,
  }),
});

    console.log("Step 2");

    const json = await response.json();

    console.log("Step 3", json);

    if (!json.result) {
      console.error(json.error);
      return;
    }

    const gptMovies = json.result.split(",");

    console.log("Step 4", gptMovies);

    const promiseArray = gptMovies.map((movie) =>
      searchMovieTMDB(movie.trim())
    );

    const tmdbResults = await Promise.all(promiseArray);

    console.log("Step 5", tmdbResults);

    dispatch(
  addGptMovieResult({
    movieNames: gptMovies,
    movieResults: tmdbResults,
  })
);
  } catch (err) {
    console.error("ERROR OCCURRED:", err);
  }
};
  return (
    <div className="pt-[10%] flex justify-center">
      <form 
       className="bg-black/80 w-1/2 grid  grid-cols-12 rounded-lg p-2"
       onSubmit={(e)=> e.preventDefault()}
       >
 <input
  ref={searchText}
  type="text"
  className="col-span-9 p-2"
  placeholder="What would you like to watch today?"
/>

 <button
  type="button"
  onClick={handleGptSearchClick}
  className="col-span-3 ml-2 bg-red-600 text-white rounded-lg"
>
  {lang[langKey].search}
</button>
      </form>
    </div>
  );
};

export default GptSearchBar;