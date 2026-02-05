import { createContext, useEffect, useState, useContext } from "react";
import axios from "axios";
import { UserContext } from "./UserContext";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useContext(UserContext);

  const [cart, setCart] = useState({ pizzas: [], customPizzas: [], total: 0 });

  useEffect(() => {
    fetchCart();
  }, [user]);

  async function fetchCart() {
    const res = await axios.get("http://localhost:7000/cart/fetchCart");
    setCart(res.data);
  }

  async function addPizzaToCart(pizzaId) {
    const res = await axios.post("http://localhost:7000/cart/addPizzaToCart", {
      pizzaId: pizzaId,
    });
    setCart(res.data);
  }

  async function incrementPizzaInCart(pizzaId) {
    const res = await axios.patch(
      `http://localhost:7000/cart/incrementPizzaInCart/${pizzaId}`
    );
    setCart(res.data);
  }

  async function decrementPizzaInCart(pizzaId) {
    const res = await axios.patch(
      `http://localhost:7000/cart/decrementPizzaInCart/${pizzaId}`
    );
    setCart(res.data);
  }

  async function addCustomPizzaToCart(basePizzaId, selectedIngredients) {
    const res = await axios.post(
      "http://localhost:7000/cart/addCustomPizzaToCart",
      {
        basePizzaId,
        selectedIngredients,
      }
    );
    setCart(res.data);
  }

  async function deletePizzaFromCart(pizzaId) {
    const res = await axios.delete(
      `http://localhost:7000/cart/deletePizzaFromCart/${pizzaId}`
    );

    setCart(res.data);
  }

  async function deleteCustomPizzaFromCart(id) {
    const res = await axios.delete(
      `http://localhost:7000/cart/deleteCustomPizzaFromCart/${id}`
    );
    setCart(res.data);
  }

  async function incrementCustomPizzaInCart(id) {
    const res = await axios.patch(
      `http://localhost:7000/cart/incrementCustomPizzaInCart/${id}`
    );
    setCart(res.data);
  }
  async function decrementCustomPizzaInCart(id) {
    const res = await axios.patch(
      `http://localhost:7000/cart/decrementCustomPizzaInCart/${id}`
    );
    setCart(res.data);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addPizzaToCart,
        addCustomPizzaToCart,
        incrementPizzaInCart,
        decrementPizzaInCart,
        deletePizzaFromCart,
        deleteCustomPizzaFromCart,
        incrementCustomPizzaInCart,
        decrementCustomPizzaInCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
