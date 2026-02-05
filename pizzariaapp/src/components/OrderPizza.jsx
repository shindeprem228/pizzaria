import { useEffect, useState } from "react";
import PizzaCard from "./PizzaCard";
import axios from "axios";

function OrderPizza() {
  const [pizzas, setPizzas] = useState([]);
  const [selectedPizzas, setSelectedPizzas] = useState([]);

  useEffect(() => {
    async function getAllPizzas() {
      const res = await axios.get("http://localhost:7000/getAllPizzas");
      // console.log(res.data);
      const resp = await axios.get(
        "http://localhost:7000/cart/getSelectedPizzas"
      );
      // console.log(resp.data);

      setPizzas(res.data);
      setSelectedPizzas(resp.data);
    }

    getAllPizzas();
  }, []);
  return (
    <>
      <div className="container">
        <br />
        <div className="row g-3" style={{ height: "18rem" }}>
          {pizzas.map((pizza) => (
            <PizzaCard
              key={pizza.id}
              pizza={pizza}
              inCart={selectedPizzas.includes(pizza._id) ? true : false}
              setSelectedPizzas={setSelectedPizzas}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default OrderPizza;
