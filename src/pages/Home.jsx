import { useFavorites } from "../context/favoritesContext.js";
function Home() {
  const { favorites } = useFavorites();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-sky-300">Welcome</h2>
      <p className="mt-2 text-slate-300">
        Your Anime, K-Pop, and Coffee journal, all in one place.
      </p>
      <p className="mt-4 text-slate-300">Saved favorites: {favorites.length}</p>
    </section>
  );
}

export default Home;
