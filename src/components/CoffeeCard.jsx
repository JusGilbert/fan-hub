function CoffeeCard({ id, name, place, rating, notes, music, vibe, onDelete }) {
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
      <button
        type="button"
        onClick={() => onDelete(id)}
        className="mt-3 rounded-lg border border-pink-300 px-3 py-1 text-sm text-pink-300 hover:bg-pink-300 hover:text-slate-900"
      >
        Delete
      </button>
    </article>
  );
}

export default CoffeeCard;