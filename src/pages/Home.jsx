import { useFavorites } from "../context/favoritesContext";

function Home() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-sky-300">Welcome</h2>
      <p className="mt-2 text-slate-300">
        Your Anime, K-Pop, and Coffee journal, all in one place.
      </p>

      <h3 className="mt-6 text-lg font-semibold text-sky-200">
        Favorite anime ({favorites.length})
      </h3>

      {favorites.length === 0 ? (
        <p className="mt-2 text-slate-400">
          No favorites yet. Save some from the Anime page!
        </p>
      ) : (
        <ul className="mt-2 space-y-2">
          {favorites.map((fav) => (
            <li
              key={fav.id}
              className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800 px-4 py-2"
            >
              <span>{fav.title}</span>
              <button
                type="button"
                onClick={() => removeFavorite(fav.id)}
                className="text-sm text-pink-300 hover:underline"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Home;