import { useState } from "react";
import { useFavorites} from "../context/favoritesContext";

function Kpop() {
  const [term, setTerm] = useState("");
  const [songs, setSongs] = useState([]);
  const [status, setStatus] = useState("idle");
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  async function handleSearch(event) {
    event.preventDefault();
    const trimmed = term.trim();
    if (trimmed === "") return;

    setStatus("loading");
    try {
      const response = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(trimmed)}&entity=song&limit=10`,
      );
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      setSongs(data.results);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  function handleReset() {
    setTerm("");
    setSongs([]);
    setStatus("idle");
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold text-sky-300">K-Pop</h2>

      <form onSubmit={handleSearch} className="mt-4 flex gap-2">
        <input
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Search for an artist..."
          className="flex-1 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-white placeholder:text-slate-400 focus:border-sky-300 focus:outline-hidden"
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-300 px-3 py-2 font-semibold text-slate-900 hover:bg-sky-200"
        >
          Search
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg bg-slate-700 px-3 py-2 font-semibold text-slate-300 hover:bg-slate-600"
        >
          Reset
        </button>
      </form>

      {status === "loading" && (
        <p className="mt-4 text-slate-300">Searching...</p>
      )}
      {status === "error" && (
        <p className="mt-4 text-slate-300">
          Something went wrong. Try again in a moment.
        </p>
      )}
      {status === "done" && songs.length === 0 && (
        <p className="mt-4 text-slate-300">
          No songs found. Try another artist!
        </p>
      )}

            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {songs.map((song) => {
          const isSaved = isFavorite("song", song.trackId);
          const art = song.artworkUrl100?.replace("100x100", "600x600");

          return (
            <li
              key={song.trackId}
              className="min-w-0 rounded-xl border border-slate-700 bg-slate-800 p-4"
            >
              <img
                src={art}
                alt={`${song.collectionName} cover`}
                className="mb-3 aspect-[9/16] w-full rounded-lg object-cover"
              />
              <h3 className="font-semibold wrap-anywhere text-sky-200">
                {song.trackName}
              </h3>
              <p className="text-sm text-slate-300 wrap-anywhere">
                {song.artistName}
              </p>
              <p className="text-sm text-slate-400 wrap-anywhere">
                {song.collectionName}
              </p>
              {song.previewUrl && (
                <audio controls className="mt-3 w-full" src={song.previewUrl} />
              )}
              <button
                type="button"
                onClick={() =>
                  isSaved
                    ? removeFavorite("song", song.trackId)
                    : addFavorite({
                        type: "song",
                        id: song.trackId,
                        title: song.trackName,
                        subtitle: song.artistName,
                      })
                }
                className={`mt-3 rounded-lg border px-3 py-1 text-sm ${
                  isSaved
                    ? "border-pink-300 text-pink-300"
                    : "border-sky-300 text-sky-300 hover:bg-sky-300 hover:text-slate-900"
                }`}
              >
                {isSaved ? "Saved ✓" : "Save"}
              </button>
            </li>
          );
        })}
      </ul>

    </section>
  );
}

export default Kpop;
