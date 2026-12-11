import useLocalStorage from "../hooks/useLocalStorage";
import { FavoritesContext } from "./favoritesContext";

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  function addFavorite(show) {
    if (favorites.some((fav) => fav.id === show.id)) return;
    setFavorites([...favorites, { id: show.id, title: show.title }]);
  }

  function removeFavorite(id) {
    setFavorites(favorites.filter((fav) => fav.id !== id));
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesProvider;