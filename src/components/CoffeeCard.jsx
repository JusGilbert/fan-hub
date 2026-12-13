function CoffeeCard({
  id,
  name,
  place,
  rating,
  notes,
  music,
  vibe,
  favorited,
  onToggleFavorite,
  onDelete,
}) {
  return (
    <article className="min-w-0 rounded-xl border border-slate-700 border-t-4 border-t-amber-200 bg-slate-800 p-4">
      <h3 className="font-semibold wrap-anywhere text-sky-200">{name}</h3>
      <p className="mt-1 text-sm text-slate-300 wrap-anywhere">
        {place} · {rating} / 5
      </p>
      <p className="mt-2 text-sm text-slate-300 wrap-anywhere">
        Notes: {notes}
      </p>
      <p className="mt-1 text-sm text-slate-400 wrap-anywhere">
        Music: {music}
      </p>
      <p className="mt-1 text-sm text-slate-400 wrap-anywhere">Vibe: {vibe}</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={onToggleFavorite}
          className={`rounded-lg border px-3 py-1 text-sm ${
            favorited
              ? "border-pink-300 text-pink-300"
              : "border-sky-300 text-sky-300 hover:bg-sky-300 hover:text-slate-900"
          }`}
        >
          {favorited ? "Favorited ✓" : "Favorite"}
        </button>
        <button
          type="button"
          onClick={() => onDelete(id)}
          className="rounded-lg border border-slate-600 px-3 py-1 text-sm text-slate-300 hover:border-pink-300 hover:text-pink-300"
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default CoffeeCard;