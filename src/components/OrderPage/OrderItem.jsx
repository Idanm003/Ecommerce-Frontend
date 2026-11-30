import { IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import classes from "./OrderPage.module.css";
import { formatPrice, showPlaceholderImage } from "../../utils/utils";

function OrderItem({
  item,
  canEdit,
  isUpdating,
  onAddHandler,
  onRemoveHandler,
  onDeleteHandler,
}) {
  const isMaxQuantity = item.quantity >= item.stock;
  return (
    <li className={classes.item}>
      <img
        src={item.photoUrl}
        alt={item.title}
        onError={showPlaceholderImage}
      />

      <div className={classes.itemInfo}>
        <h3>{item.title}</h3>
        <p>{formatPrice(item.price)} each</p>
      </div>

      {canEdit ? (
        <div className={classes.quantity}>
          <IconButton
            size="small"
            onClick={() => onRemoveHandler(item.itemId)}
            disabled={isUpdating}
            aria-label="Remove one"
          >
            <RemoveIcon />
          </IconButton>
          <span>{item.quantity}</span>
          <IconButton
            size="small"
            onClick={() => onAddHandler(item.itemId)}
            disabled={isUpdating || isMaxQuantity}
            aria-label="Add one"
          >
            <AddIcon />
          </IconButton>
        </div>
      ) : (
        <p className={classes.quantityText}>Qty: {item.quantity}</p>
      )}
      <p className={classes.lineTotal}>
        {formatPrice(item.price * item.quantity)}
      </p>

      {canEdit && (
        <IconButton
          onClick={() => onDeleteHandler(item.itemId)}
          disabled={isUpdating}
          aria-label="Remove item from order"
        >
          <DeleteIcon />
        </IconButton>
      )}
    </li>
  );
}

export default OrderItem;
