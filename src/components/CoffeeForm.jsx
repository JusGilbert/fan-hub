import { useState } from "react";

const emptyForm = {
  name: "",
  place: "",
  rating: 3,
  notes: "",
  music: "",
  vibe: "",
};

const fieldClass =
  "rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-white placeholder:text-slate-400 focus:border-sky-300 focus:outline-hidden";

function CoffeeForm({ onAddCoffee }) {
  const [formData, setFormData] = useState(emptyForm);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (formData.name.trim() === "") return;
    onAddCoffee({ ...formData, rating: Number(formData.rating) });
    setFormData(emptyForm);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 grid gap-3 rounded-xl border border-slate-700 bg-slate-800/50 p-4"
    >
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="What did you drink?"
        className={fieldClass}
      />
      <input
        name="place"
        value={formData.place}
        onChange={handleChange}
        placeholder="Where or what beans?"
        className={fieldClass}
      />
      <label className="flex items-center gap-2 text-slate-300">
        Rating (1-5)
        <input
          name="rating"
          type="number"
          min="1"
          max="5"
          step="0.5"
          value={formData.rating}
          onChange={handleChange}
          className={`${fieldClass} w-24`}
        />
      </label>
      <textarea
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Tasting notes"
        className={`${fieldClass} min-h-20`}
      />
      <input
        name="music"
        value={formData.music}
        onChange={handleChange}
        placeholder="What were you listening to?"
        className={fieldClass}
      />
      <input
        name="vibe"
        value={formData.vibe}
        onChange={handleChange}
        placeholder="Overall vibe"
        className={fieldClass}
      />
      <button
        type="submit"
        className="rounded-lg bg-sky-300 px-4 py-2 font-semibold text-slate-900 hover:bg-sky-200"
      >
        Add coffee
      </button>
    </form>
  );
}

export default CoffeeForm;