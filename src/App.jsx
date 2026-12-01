import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./components/context/AuthProvider";
import { FavoritesProvider } from "./components/context/FavoritesProvider";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Favorites from "./components/Favorites/Favorites";
import Orders from "./components/Orders/Orders";
import Profile from "./components/Profile/Profile";
import ItemDetails from "./components/ItemDetails/ItemDetail";
import OrderPage from "./components/OrderPage/OrderPage";

function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/items/:itemId" element={<ItemDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/:orderId" element={<OrderPage />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </FavoritesProvider>
    </AuthProvider>
  );
}

export default App;
