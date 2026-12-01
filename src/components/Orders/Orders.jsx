import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import classes from "./Orders.module.css";
import AuthContext from "../context/AuthProvider";
import { getAllOrders } from "../services/api";
import { formatDate, formatPrice } from "../../utils/utils";

function Orders() {
  const { auth } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    if (!auth) return;

    getAllOrders(auth)
      .then((res) => {
        // Newest orders first
        const sorted = [...res.data].sort(
          (a, b) => new Date(b.orderDate) - new Date(a.orderDate)
        );
        setOrders(sorted);
      })
      .catch(() => setErrMsg("Could not load your orders"))
      .finally(() => setIsLoading(false));
  }, [auth]);

  if (!auth) {
    return (
      <p className={classes.message}>
        Please <Link to="/login">login</Link> to see your orders.
      </p>
    );
  }

  return (
    <section>
      <h1>My Orders</h1>

      {isLoading && <p>Loading...</p>}
      {errMsg && <p className={classes.errmsg}>{errMsg}</p>}

      {!isLoading && !errMsg && orders.length === 0 && (
        <p className={classes.message}>
          You don't have any orders yet. <Link to="/">Start shopping</Link>
        </p>
      )}

      {orders.length > 0 && (
        <ul className={classes.list}>
          {orders.map((order) => {
            const isPending = order.status === "TEMP";
            return (
              <li key={order.orderId}>
                <Link to={`/orders/${order.orderId}`} className={classes.order}>
                  <div>
                    <h3>Order #{order.orderId}</h3>
                    <p>{formatDate(order.orderDate)}</p>
                  </div>
                  <span
                    className={`${classes.status} ${
                      isPending ? classes.pending : classes.closed
                    }`}
                  >
                    {isPending ? "Pending" : "Closed"}
                  </span>
                  <span className={classes.total}>
                    {formatPrice(order.totalPrice)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default Orders;
