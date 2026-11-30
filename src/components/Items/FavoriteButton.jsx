import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IconButton } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import classes from "./FavoriteButton.module.css";
import AuthContext from "../context/AuthProvider";
import FavoritesContext from "../context/FavoritesProvider";

function FavoriteButton({ itemId }) {
  const { auth } = useContext(AuthContext);
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);

  const clickHandler = async () => {
    if (!auth) {
      navigate("/login");
      return;
    }

    setIsSaving(true);
    await toggleFavorite(itemId);
    setIsSaving(false);
  };

  return (
    <IconButton
      className={classes.button}
      onClick={clickHandler}
      disabled={isSaving}
      aria-label={
        isFavorite(itemId) ? "Remove from favorites" : "Add to favorites"
      }
    >
      {isFavorite(itemId) ? (
        <FavoriteIcon color="secondary" />
      ) : (
        <FavoriteBorderIcon />
      )}
    </IconButton>
  );
}

export default FavoriteButton;
