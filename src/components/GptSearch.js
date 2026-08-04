import GptSearchBar from "./GptSearchBar";

const GptSearch = () => {
  return (
    <div className="relative min-h-screen">
      <img
        src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1920&auto=format&fit=crop"
        alt="background"
        className="fixed inset-0 w-full h-full object-cover -z-10"
      />

      <div className="fixed inset-0 bg-black/50 -z-10"></div>

      <GptSearchBar />
    </div>
  );
};

export default GptSearch;