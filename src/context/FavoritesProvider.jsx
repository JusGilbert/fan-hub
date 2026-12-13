import useLocalStorage from "../hooks/useLocalStorage";
import { FavoritesContext } from "./favoritesContext";

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage("fanhub-favorites", []);

  function isFavorite(type, id) {
    return favorites.some((fav) => fav.type === type && fav.id === id);
  }

  function addFavorite(item) {
    if (isFavorite(item.type, item.id)) return;
    setFavorites([...favorites, item]);
  }

  function removeFavorite(type, id) {
    setFavorites(
      favorites.filter((fav) => !(fav.type === type && fav.id === id)),
    );
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesProvider;