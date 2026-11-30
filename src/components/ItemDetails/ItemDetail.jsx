import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import classes from "./ItemDetails.module.css";
import FavoriteButton from "../Items/FavoriteButton";
import AddToOrderButton from "../Items/AddToOrderButton";
import { getItem } from "../services/api";
import {
  formatPrice,
  formatStock,
  showPlaceholderImage,
} from "../../utils/utils";

function ItemDetail() {
  const { itemId } = useParams();
  const [item, setItem] = useState("");
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    getItem(itemId)
      .then((res) => {
        setItem(res.data);
      })
      .catch(() => {
        setErrMsg("Item not found");
      });
  }, [itemId]);

  if (errMsg) {
    return (
      <section>
        <h1>{errMsg}</h1>
        <Link to="/">Back to all items</Link>
      </section>
    );
  }

  if (!item) {
    return <p>Loading...</p>;
  }

  return (
    <section className={classes.details}>
      <div className={classes.imageBox}>
        <img
          src={item.photoUrl}
          alt={item.title}
          onError={showPlaceholderImage}
        />
      </div>

      <div className={classes.info}>
        <Link to="/">← Back to all items</Link>
        <div className={classes.titleRow}>
          <h1>{item.title}</h1>
          <FavoriteButton itemId={item.itemId} />
        </div>
        <p className={classes.price}>{formatPrice(item.price)}</p>
        <p className={item.stock === 0 ? classes.noStock : classes.stock}>
          {formatStock(item.stock)}
        </p>
        <div className={classes.addButton}>
          <AddToOrderButton item={item} />
        </div>
      </div>
    </section>
  );
}

export default ItemDetail;
