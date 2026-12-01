import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@mui/material";
import classes from "./OrderPage.module.css";
import OrderItem from "./OrderItem";
import AuthContext from "../context/AuthProvider";
import {
  addItemToOrder,
  deleteItemFromOrder,
  getOrder,
  payOrder,
  removeItemFromOrder,
} from "../services/api";
import { formatDate, formatPrice } from "../../utils/utils";

function OrderPage() {
  const { orderId } = useParams();
  const { auth } = useContext(AuthContext);

  const [orderData, setOrderData] = useState(null);
  const [errMsg, setErrMsg] = useState("");
  const [isUpdating, setsUpdating] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  useEffect(() => {
    if (!auth) return;

    getOrder(auth, orderId)
      .then((res) => {
        setOrderData(res.data);
      })
      .catch(() => {
        setErrMsg("Order not found");
      });
  }, [auth, orderId]);

  const updateOrder = async (apiCall) => {
    setsUpdating(true);
    setErrMsg("");
    try {
      const res = await apiCall();
      if (res.data) {
        setOrderData(res.data);
      } else {
        setIsDeleted(true);
      }
    } catch (e) {
      setErrMsg(e.response?.data || "Something went wrong, please try again");
    }
    setsUpdating(false);
  };

  const addHandler = (itemId) => {
    updateOrder(() => addItemToOrder(auth, itemId));
  };

  const removeHandler = (itemId) => {
    updateOrder(() => removeItemFromOrder(auth, itemId));
  };

  const deleteHandler = (itemId) => {
    updateOrder(() => deleteItemFromOrder(auth, itemId));
  };

  const payHandler = async () => {
    const total = formatPrice(orderData.order.totalPrice);
    if (!window.confirm("Pay " + total + " for this order?")) return;

    await updateOrder(() => payOrder(auth));
    setIsPaid(true);
  };

  if (!auth) {
    return (
      <p className={classes.message}>
        Please <Link to="/login">login</Link> to see your orders.
      </p>
    );
  }

  if (isDeleted) {
    return (
      <section className={classes.message}>
        <h2>Your order is empty</h2>
        <p>You removed all the items, so the order was deleted.</p>
        <Link to="/">Back to shopping</Link>
      </section>
    );
  }

  if (!orderData) {
    return errMsg ? (
      <p className={classes.message}>{errMsg}</p>
    ) : (
      <p>Loading...</p>
    );
  }

  const { order, items, itemsCount } = orderData;
  const isPending = order.status === "TEMP";

  return (
    <section className={classes.orderPage}>
      <Link to="/orders" className={classes.back}>
        ← All orders
      </Link>

      <h1>
        Order #{order.orderId} {isPending ? "(Pending)" : "(Closed)"}
      </h1>
      <p className={classes.date}>{formatDate(order.orderDate)}</p>

      {isPaid && !isPending && (
        <p className={classes.success}>
          Payment successful! Your order is now closed.
        </p>
      )}
      {errMsg && <p className={classes.errmsg}>{errMsg}</p>}

      <div className={classes.layout}>
        <ul className={classes.items}>
          {items.map((item) => {
            return (
              <OrderItem
                key={item.itemId}
                item={item}
                canEdit={isPending}
                isUpdating={isUpdating}
                onAddHandler={addHandler}
                onRemoveHandler={removeHandler}
                onDeleteHandler={deleteHandler}
              />
            );
          })}
        </ul>

        <div className={classes.summary}>
          <h2>Summary</h2>
          <p>Items: {itemsCount}</p>
          <p>Shipping address: {order.shippingAddress}</p>
          <p className={classes.total}>
            Total: {formatPrice(order.totalPrice)}
          </p>

          {isPending && (
            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={payHandler}
              disabled={isUpdating}
            >
              Pay {formatPrice(order.totalPrice)}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default OrderPage;
