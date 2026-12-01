import { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import classes from "./Favorites.module.css";
import AuthContext from "../context/AuthProvider";
import FavoritesContext from "../context/FavoritesProvider";
import ItemList from "../Items/ItemList";
import { getFavorites } from "../services/api";

function Favorites() {
  const { auth } = useContext(AuthContext);
  const { isFavorite } = useContext(FavoritesContext);
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!auth) return;

    getFavorites(auth)
      .then((res) => {
        setItems(res.data);
      })
      .catch((e) => console.error(e))
      .finally(() => {
        setIsLoading(false);
      });
  }, [auth]);

  if (!auth) {
    return (
      <section className={classes.message}>
        <h1>Favorites</h1>
        <p>
          Please <Link to="/login">login</Link> to see your favorite items.
        </p>
      </section>
    );
  }

  const favoriteItems = items.filter((item) => isFavorite(item.itemId));

  return (
    <>
      <h1>My Favorites</h1>

      {isLoading && <p>Loading...</p>}

      {!isLoading && favoriteItems.length === 0 && (
        <p className={classes.message}>
          You don't have favorite items yet. Click the ♡ on any item to add it.
        </p>
      )}

      {!isLoading && favoriteItems.length > 0 && (
        <ItemList items={favoriteItems} />
      )}
    </>
  );
}

export default Favorites;
