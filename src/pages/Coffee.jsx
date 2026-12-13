import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import CoffeeForm from "../components/CoffeeForm";
import CoffeeCard from "../components/CoffeeCard";
import { useFavorites } from "../context/favoritesContext";

function Coffee() {
  const [coffees, setCoffees] = useLocalStorage("fanhub-coffees", []);
  const [minRating, setMinRating] = useState(0);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  function addCoffee(coffee) {
    setCoffees([...coffees, { ...coffee, id: Date.now() }]);
  }

  function deleteCoffee(id) {
  removeFavorite("coffee", id);
  setCoffees(coffees.filter((coffee) => coffee.id !== id));
}

function toggleFavorite(coffee) {
  if (isFavorite("coffee", coffee.id)) {
    removeFavorite("coffee", coffee.id);
  } else {
    addFavorite({
      type: "coffee",
      id: coffee.id,
      title: coffee.name,
      subtitle: coffee.place,
    });
  }
}

  const visibleCoffees = coffees.filter((coffee) => coffee.rating >= minRating);

  return (
    <section>
      <h2 className="text-2xl font-semibold text-sky-300">Coffee</h2>

      <CoffeeForm onAddCoffee={addCoffee} />

      <label className="mt-6 flex items-center gap-2 text-slate-300">
        Show:
        <select
          value={minRating}
          onChange={(event) => setMinRating(Number(event.target.value))}
          className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-white focus:border-sky-300 focus:outline-hidden"
        >
          <option value={0}>All ratings</option>
          <option value={3}>3 and up</option>
          <option value={4}>4 and up</option>
          <option value={4.5}>4.5 and up</option>
        </select>
      </label>

      {coffees.length === 0 ? (
        <p className="mt-4 text-slate-400">
          No coffees yet. Add your first one above!
        </p>
      ) : visibleCoffees.length === 0 ? (
        <p className="mt-4 text-slate-400">No coffees match that rating yet.</p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {visibleCoffees.map((coffee) => (
            <CoffeeCard
  key={coffee.id}
  {...coffee}
  favorited={isFavorite("coffee", coffee.id)}
  onToggleFavorite={() => toggleFavorite(coffee)}
  onDelete={deleteCoffee}
/>
          ))}
        </div>
      )}
    </section>
  );
}

export default Coffee;
