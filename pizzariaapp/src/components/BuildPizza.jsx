import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function BuildPizza() {
  const [ingredients, setIngredients] = useState([]);
  const [pizzas, setPizzas] = useState([]);

  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [selectedPizza, setSelectedPizza] = useState("");

  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!ingredients.length || !pizzas.length) return;

    let newTotal = ingredients
      .filter((ing) => selectedIngredients.includes(ing._id))
      .reduce((sum, ing) => sum + ing.price, 0);

    let pizza = pizzas.find((pizza) => pizza._id === selectedPizza);

    const pizzaPrice = pizza?.price ?? 0;

    setTotal(newTotal + pizzaPrice);
  }, [selectedIngredients, ingredients, selectedPizza]);

  const cartContext = useContext(CartContext);

  useEffect(() => {
    async function getAllIngredientsAndPizzas() {
      const resIngredients = await axios.get(
        "http://localhost:7000/getAllIngredients"
      );
      setIngredients(resIngredients.data);

      const resPizzas = await axios.get("http://localhost:7000/getAllPizzas");
      setPizzas(resPizzas.data);
    }
    getAllIngredientsAndPizzas();
  }, []);

  function handleCheckboxChange(ingredientId) {
    setSelectedIngredients((prev) => {
      if (prev.includes(ingredientId)) {
        return prev.filter((id) => id != ingredientId);
      } else {
        return [...prev, ingredientId];
      }
    });
  }

  function handleBuildPizza() {
    cartContext.addCustomPizzaToCart(selectedPizza, selectedIngredients);
  }
  return (
    <>
      <br />
      <p className="text-center">
        Pizzeria now gives you options to build your own pizza. Customize your
        pizza by choosing ingredients from the list given below.
      </p>

      <div className="container w-50 ">
        <select
          className="form-select"
          value={selectedPizza}
          onChange={(e) => setSelectedPizza(e.target.value)}
        >
          <option value="">Select base pizza</option>
          {pizzas.map((pizza) => (
            <option key={pizza._id} value={pizza._id}>
              {pizza.name}
            </option>
          ))}
        </select>
        <br />
        <table className="table table-striped table-bordered text-center">
          <tbody>
            {ingredients.map((ingredient) => (
              <tr key={ingredient.id}>
                <td>
                  <img
                    className="img-fluid"
                    style={{ height: "30px", width: "50px" }}
                    src={ingredient.image}
                    alt=""
                  />
                </td>
                <td>
                  <b>
                    {ingredient.tname} &nbsp; {ingredient.price}.00₹
                  </b>
                </td>
                <td>
                  <input
                    disabled={!selectedPizza}
                    type="checkbox"
                    checked={selectedIngredients.includes(ingredient._id)}
                    onChange={() => handleCheckboxChange(ingredient._id)}
                  />
                  &nbsp;
                  <p className="bt d-inline text-warning">Add</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h4>Total Cost : ₹{total}.00</h4>
        <div className="text-center">
          {selectedPizza && selectedIngredients.length > 0 ? (
            <Link
              to="/shoppingCart"
              onClick={handleBuildPizza}
              className="btn btn-dark text-warning mb-2"
            >
              Build Ur Pizza
            </Link>
          ) : (
            <button className="btn btn-dark text-warning mb-2" disabled>
              Select Base Pizza and ingredients
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default BuildPizza;
