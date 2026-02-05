import axios from "axios";
import { useEffect, useState } from "react";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    async function fetchOrders() {
      const res = await axios.get(
        "http://localhost:7000/order/getAllOrdersOfUser"
      );
      setOrders(res.data);
    }
    fetchOrders();
  }, []);

  return (
    <>
      <br />
      <div className="container">
        <h3 className="text-center mb-4">Your Orders</h3>

        <div className="row g-4">
          {orders.length > 0 ? (
            orders.map((order, index) => (
              <div className="col-md-6" key={order._id}>
                <div
                  className="card shadow border-0"
                  style={{ borderRadius: "12px" }}
                >
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="mb-0">Order #{index + 1}</h5>
                      <span className="badge bg-primary">
                        ₹{order.totalAmount}
                      </span>
                    </div>

                    <small className="text-muted">
                      {new Date(order.createdAt).toLocaleString()}
                    </small>

                    <hr />

                    {/* Regular Pizzas */}
                    {order.pizzas.length > 0 && (
                      <>
                        <h6 className="text-secondary">Regular Pizzas</h6>
                        <div className="list-group mb-2">
                          {order.pizzas.map((p) => (
                            <div
                              key={p._id}
                              className="list-group-item py-2 px-3 rounded mb-2"
                              style={{ background: "#f8f9fa" }}
                            >
                              <div className="d-flex justify-content-between">
                                <strong>{p.name}</strong>
                                <span>x{p.quantity}</span>
                              </div>
                              <small className="text-muted">₹{p.price}</small>

                              {p.ingredients?.length > 0 && (
                                <p className="mt-1 mb-0">
                                  <small>
                                    <b>Ingredients:</b>{" "}
                                    {p.ingredients.join(", ")}
                                  </small>
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {/* Custom Pizzas */}
                    {order.customPizzas.length > 0 && (
                      <>
                        <h6 className="text-secondary mt-3">Custom Pizzas</h6>
                        <div className="list-group">
                          {order.customPizzas.map((c, idx) => (
                            <div
                              key={idx}
                              className="list-group-item py-2 px-3 rounded mb-2"
                              style={{ background: "#eef7ff" }}
                            >
                              <div className="d-flex justify-content-between">
                                <strong>Custom Pizza</strong>
                                <span>x{c.quantity}</span>
                              </div>
                              <small className="text-muted">₹{c.price}</small>

                              <p className="mt-1 mb-0">
                                <small>
                                  <b>Base:</b> {c.basePizza?.name}
                                </small>
                              </p>

                              {c.ingredients?.length > 0 && (
                                <p className="mb-0">
                                  <small>
                                    <b>Extras:</b>{" "}
                                    {c.ingredients
                                      .map((i) => i.tname)
                                      .join(", ")}
                                  </small>
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <h4 className="text-center mt-5">
              You haven't placed any order yet
            </h4>
          )}
        </div>
      </div>
    </>
  );
}

export default MyOrders;
