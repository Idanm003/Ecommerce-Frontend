import classes from "./ItemList.module.css";
import ItemCard from "./ItemCard";

function ItemList({ items }) {
  return (
    <ul className={classes.list}>
      {items.map((item) => {
        return (
          <li key={item.itemId}>
            <ItemCard item={item} />
          </li>
        );
      })}
    </ul>
  );
}

export default ItemList;
