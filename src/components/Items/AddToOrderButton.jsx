import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import AuthContext from "../context/AuthProvider";
import { addItemToOrder } from "../services/api";

function AddToOrderButton({ item }) {
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const isOutOfStock = item.stock === 0;

  const clickHandler = async () => {
    if (!auth) {
      navigate("/login");
      return;
    }

    setIsAdding(true);
    try {
      await addItemToOrder(auth, item.itemId);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1500);
    } catch (e) {
      alert(e.response?.data || "Could not add item to your order");
    }
    setIsAdding(false);
  };

  let label = "Add to order";
  if (isOutOfStock) label = "Out of stock";
  if (isAdded) label = "Added to order";

  return (
    <Button
      variant="contained"
      fullWidth
      onClick={clickHandler}
      disabled={isOutOfStock || isAdding}
      color={isAdded ? "success" : "primary"}
    >
      {label}
    </Button>
  );
}

export default AddToOrderButton;
