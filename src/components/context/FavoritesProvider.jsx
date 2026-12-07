import { createContext, useContext, useEffect, useState } from "react";
import AuthContext from "./AuthProvider";
import { addFavorite, getFavorites, removeFavorite } from "../services/api";

const FavoritesContext = createContext({});

export const FavoritesProvider = ({ children }) => {
  const { auth } = useContext(AuthContext);
  const [favorites, setFavorites] = useState({ owner: null, ids: [] });

  const favoriteIds = auth && favorites.owner === auth ? favorites.ids : [];

  useEffect(() => {
    if (!auth) return;

    let ignore = false;

    getFavorites()
      .then((res) => {
        if (!ignore) {
          setFavorites({
            owner: auth,
            ids: res.data.map((item) => item.itemId),
          });
        }
      })
      .catch((e) => console.error(e));

    return () => {
      ignore = true;
    };
  }, [auth]);

  const isFavorite = (itemId) => {
    return favoriteIds.includes(itemId);
  };

  const toggleFavorite = async (itemId) => {
    try {
      if (isFavorite(itemId)) {
        await removeFavorite(itemId);
        setFavorites({
          owner: auth,
          ids: favoriteIds.filter((id) => id !== itemId),
        });
      } else {
        await addFavorite(itemId);
        setFavorites({ owner: auth, ids: [...favoriteIds, itemId] });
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
