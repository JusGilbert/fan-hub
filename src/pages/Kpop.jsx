import { useState } from "react";

function Kpop() {
  const [term, setTerm] = useState("");
  const [songs, setSongs] = useState([]);
  const [status, setStatus] = useState("idle");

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
      <h2 className="text-2xl font-semibold text-sky-300">Kpop</h2>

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
        {songs.map((song) => (
          <li
            key={song.trackId}
            className="min-w-0 rounded-xl border border-slate-700 bg-slate-800 p-4"
          >
            <img
              src={song.artworkUrl100}
              alt={`${song.collectionName} cover`}
              className="mb-3 w-full rounded-lg"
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
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Kpop;
