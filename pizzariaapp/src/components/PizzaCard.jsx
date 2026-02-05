import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function PizzaCard({ pizza, inCart, setSelectedPizzas }) {
  const cartContext = useContext(CartContext);
  return (
    <div className="col-md-6 card p-3">
      <div className="row">
        <div className="col-md-3 text-center">
          <h4>
            {pizza.name} <br />{" "}
            {pizza.type == "veg" ? <span>🟩</span> : <span>🟥</span>} <br />
          </h4>
          <h6>₹{pizza.price}</h6>
        </div>
        <div className="col-md-6">
          <p>
            {pizza.description}
            <br />
            <br />
            <b> Ingredients: </b>
            {pizza.ingredients.map((ing) => ing).join(",")}
            <br />
            <br />
            <b> Toppings:</b> {pizza.topping.map((t) => t).join(",")}
          </p>
        </div>
        <div className="col-md-3 text-center">
          <img className="img-fluid" src={pizza.image} />
          <br />
          <br />
          <button
            onClick={() => {
              cartContext.addPizzaToCart(pizza._id);
              setSelectedPizzas((prev) => [...prev, pizza._id]);
            }}
            className="btn btn-warning"
            disabled={inCart}
          >
            {inCart ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PizzaCard;
