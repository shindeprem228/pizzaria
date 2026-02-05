import { Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import OrderPizza from "./OrderPizza";
import BuildPizza from "./BuildPizza";
import ShoppingCart from "./ShoppingCart";
import Register from "./Register";
import Home from "./Home";
import Login from "./Login";
import MyOrders from "./MyOrders";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/order" element={<OrderPizza />} />
        <Route path="/build" element={<BuildPizza />} />
        <Route path="/myOrders" element={<MyOrders />} />
        <Route path="/shoppingCart" element={<ShoppingCart />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
