import { useFavorites } from "../context/favoritesContext";

const sections = [
  {
    type: "anime",
    heading: "Favorite anime",
    empty: "No favorite anime yet. Save some from the Anime page!",
  },
  {
    type: "song",
    heading: "Favorite songs",
    empty: "No favorite songs yet. Save some from the Kpop page!",
  },
  {
    type: "coffee",
    heading: "Favorite coffees",
    empty: "No favorite coffees yet. Mark some on the Coffee page!",
  },
];

function Home() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-sky-300">Welcome</h2>
      <p className="mt-2 text-slate-300">
        Your Anime, K-Pop, and Coffee journal, all in one place.
      </p>

      {sections.map((section) => {
        const items = favorites.filter((fav) => fav.type === section.type);

        return (
          <div key={section.type} className="mt-6">
            <h3 className="text-lg font-semibold text-sky-200">
              {section.heading} ({items.length})
            </h3>

            {items.length === 0 ? (
              <p className="mt-2 text-slate-400">{section.empty}</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {items.map((fav) => (
                  <li
                    key={`${fav.type}-${fav.id}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2"
                  >
                    <span className="min-w-0 wrap-anywhere">
                      {fav.title}
                      {fav.subtitle && (
                        <span className="text-slate-400"> · {fav.subtitle}</span>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFavorite(fav.type, fav.id)}
                      className="shrink-0 text-sm text-pink-300 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </section>
  );
}

export default Home;