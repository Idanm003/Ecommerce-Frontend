import { createContext, useContext, useEffect, useState } from "react";
import AuthContext from "./AuthProvider";
import { addFavorite, getFavorites, removeFavorite } from "../services/api";

const FavoritesContext = createContext({});

export const FavoritesProvider = ({ children }) => {
  const { auth } = useContext(AuthContext);
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    if (!auth) return;

    getFavorites(auth)
      .then((res) => {
        setFavoriteIds(res.data.map((item) => item.itemId));
      })
      .catch((e) => console.error(e));
  }, [auth]);

  const isFavorite = (itemId) => {
    return auth ? favoriteIds.includes(itemId) : false;
  };

  const toggleFavorite = async (itemId) => {
    try {
      if (isFavorite(itemId)) {
        await removeFavorite(auth, itemId);
        setFavoriteIds(favoriteIds.filter((id) => id !== itemId));
      } else {
        await addFavorite(auth, itemId);
        setFavoriteIds([...favoriteIds, itemId]);
      }
    } catch (e) {
      alert(e.response?.data || "Could not update your favorites");
    }
  };

  return (
    <FavoritesContext.Provider value={{ isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export default FavoritesContext;
