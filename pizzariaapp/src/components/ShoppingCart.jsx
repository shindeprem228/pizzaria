import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";
import axios from "axios";

function ShoppingCart() {
  const cartContext = useContext(CartContext);
  const { user } = useContext(UserContext);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
      setAddress(user.address || "");
    } else {
      setName("");
      setPhone("");
      setAddress("");
    }
  }, [user]);

  async function placeOrder(e) {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:7000/order/place", {
        name,
        phone,
        address,
      });
      if (res.data.message === "Order placed successfully") {
        alert(res.data.message);
        cartContext.fetchCart();
      } else {
        alert("Failed to place order");
      }
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      <div className="row w-100 p-5">
        <div className="col-md-9">
          <br />
          <h2 className="text-center">Your Cart</h2>
          <br />
          <div>
            {cartContext.cart.pizzas.length <= 0 &&
            cartContext.cart.customPizzas.length <= 0 ? (
              <>
                <h4 className="text-center">
                  Your cart is empty, add pizzas in your cart
                </h4>
              </>
            ) : (
              ""
            )}
            {cartContext.cart.pizzas.length > 0 ? (
              <>
                <h4>Regular Pizzas</h4>
                <table className="table table-striped text-center">
                  <thead>
                    <tr>
                      <th>Pizza</th>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Delete</th>
                    </tr>
                  </thead>

                  <tbody>
                    {cartContext.cart.pizzas.map((pizza) => (
                      <tr key={pizza.pizzaId}>
                        <td>
                          <img
                            style={{ height: "150px", width: "200px" }}
                            className="img-fluid"
                            src={pizza.image}
                            alt=""
                          />
                        </td>
                        <td>{pizza.name}</td>
                        <td>{pizza.type}</td>
                        <td style={{ width: "10rem" }}>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => {
                              cartContext.decrementPizzaInCart(pizza.pizzaId);
                            }}
                            disabled={pizza.quantity == 1 ? "disabled" : ""}
                          >
                            -
                          </button>
                          &nbsp;&nbsp;&nbsp;{pizza.quantity}&nbsp;&nbsp;&nbsp;
                          <button
                            className="btn btn-outline-success"
                            onClick={() => {
                              cartContext.incrementPizzaInCart(pizza.pizzaId);
                            }}
                          >
                            +
                          </button>
                        </td>
                        <td>₹{pizza.price}</td>
                        <td>
                          <button
                            className="btn btn-danger"
                            onClick={() => {
                              cartContext.deletePizzaFromCart(pizza.pizzaId);
                            }}
                          >
                            <i className="fa-solid fa-trash"></i>
                            &nbsp; Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              ""
            )}

            <br />

            {cartContext.cart.customPizzas.length > 0 ? (
              <>
                <h4>Custom Pizzas</h4>
                <table className="table table-striped  text-center">
                  <thead>
                    <tr>
                      <th>Base Pizza</th>
                      <th>Name</th>
                      <th>Extra Ingredients / Toppings</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartContext.cart.customPizzas.map((pizza) => (
                      <tr key={pizza.basePizza.pizzaId}>
                        <td style={{ width: "200px" }}>
                          <img
                            style={{ height: "150px", width: "200px" }}
                            className="img-fluid"
                            src={pizza.basePizza.image}
                            alt="image"
                          />
                        </td>
                        <td>{pizza.basePizza.name}</td>
                        <td>
                          {pizza.ingredients.map((ing) => ing.tname).join(", ")}
                        </td>

                        <td style={{ width: "10rem" }}>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => {
                              cartContext.decrementCustomPizzaInCart(pizza._id);
                            }}
                            disabled={pizza.quantity == 1 ? "disabled" : ""}
                          >
                            -
                          </button>
                          &nbsp;&nbsp;&nbsp;{pizza.quantity}&nbsp;&nbsp;&nbsp;
                          <button
                            className="btn btn-outline-success"
                            onClick={() => {
                              cartContext.incrementCustomPizzaInCart(pizza._id);
                            }}
                          >
                            +
                          </button>
                        </td>
                        <td>₹{pizza.price}</td>

                        <td style={{ width: "7rem" }}>
                          <button
                            className="btn btn-danger"
                            onClick={() => {
                              cartContext.deleteCustomPizzaFromCart(pizza._id);
                            }}
                          >
                            <i className="fa-solid fa-trash"></i>
                            &nbsp; Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              ""
            )}
          </div>
        </div>

        <div className="col-md-3" style={{ marginTop: "8rem" }}>
          <div className="card text-center shadow-sm p-3">
            <h5 className="mb-2">Cart Total</h5>
            <h4 className="text-success fw-bold">{cartContext.cart.total} ₹</h4>
          </div>

          <div className="card mt-4 shadow-sm p-4">
            <h5 className="text-center mb-3">User Details</h5>

            <form onSubmit={placeOrder}>
              <input
                required
                className="form-control mb-2"
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                required
                className="form-control mb-2"
                type="tel"
                placeholder="Phone No."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <input
                required
                className="form-control mb-3"
                type="text"
                placeholder="Full Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <button
                type="submit"
                disabled={cartContext.cart.total <= 0}
                className="btn btn-success w-100"
              >
                Order Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default ShoppingCart;
