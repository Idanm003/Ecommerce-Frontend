import { Link } from "react-router-dom";
import { Card } from "@mui/material";
import classes from "./ItemCard.module.css";
import FavoriteButton from "./FavoriteButton";
import AddToOrderButton from "./AddToOrderButton";
import {
  formatPrice,
  formatStock,
  showPlaceholderImage,
} from "../../utils/utils";

function ItemCard({ item }) {
  const isOutOfStock = item.stock === 0;

  return (
    <Card className={classes.card}>
      <div className={classes.favorite}>
        <FavoriteButton itemId={item.itemId} />
      </div>

      <Link to={"/items/" + item.itemId} className={classes.link}>
        <div className={classes.imageBox}>
          <img
            src={item.photoUrl}
            alt={item.title}
            onError={showPlaceholderImage}
            className={isOutOfStock ? classes.soldOut : ""}
          />
        </div>

        <div className={classes.details}>
          <h3>{item.title}</h3>
          <p className={classes.price}>{formatPrice(item.price)}</p>
          <p className={isOutOfStock ? classes.noStock : classes.stock}>
            {formatStock(item.stock)}
          </p>
        </div>
      </Link>

      <div className={classes.actions}>
        <AddToOrderButton item={item} />
      </div>
    </Card>
  );
}

export default ItemCard;
