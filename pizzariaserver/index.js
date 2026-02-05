const express = require("express");
const app = express();
const conn = require("./config/config");
const cors = require("cors");
const pizzas = require("./models/pizzaModel");
const ingredients = require("./models/ingredientModel");
const Cart = require("./models/cartModel");
const User = require("./models/userModel");
const Order = require("./models/orderModel");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const cookieParser = require("cookie-parser");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(cookieParser());

(async () => {
  await conn();
})();

async function findOrCreateCart(userId) {
  const effectiveUserId = userId || null;

  let cart = await Cart.findOne({ userId: effectiveUserId });

  if (!cart) {
    cart = new Cart({
      userId: effectiveUserId,
      pizzas: [],
      customPizzas: [],
      total: 0,
    });
    await cart.save();
  }

  return cart;
}

app.get("/getAllPizzas", async (req, res) => {
  const allPizzas = await pizzas.find({});
  res.json(allPizzas);
});

app.get("/getAllIngredients", async (req, res) => {
  const allIngredients = await ingredients.find();

  res.json(allIngredients);
});

app.get("/cart/fetchCart", async (req, res) => {
  const token = req.cookies?.token;
  let userId = null;

  if (token) {
    try {
      const data = jwt.verify(token, "MY_SECRET_KEY");
      userId = data.id;
    } catch (err) {}
  }

  const cart = await findOrCreateCart(userId);
  res.json(cart);
});

app.post("/cart/addPizzaToCart", async (req, res) => {
  const { pizzaId } = req.body;
  const token = req.cookies?.token;
  let userId = null;

  if (token) {
    try {
      const data = jwt.verify(token, "MY_SECRET_KEY");
      userId = data.id;
    } catch (err) {}
  }

  const cart = await findOrCreateCart(userId);
  const pizza = await pizzas.findById(pizzaId);

  const existing = cart.pizzas.find((p) => p.pizzaId.toString() === pizzaId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.pizzas.push({
      pizzaId: pizza._id,
      explicitId: pizza.id,
      type: pizza.type,
      price: pizza.price,
      name: pizza.name,
      image: pizza.image,
      description: pizza.description,
      ingredients: pizza.ingredients,
      topping: pizza.topping,
      quantity: 1,
    });
  }

  cart.total =
    cart.pizzas.reduce((sum, p) => sum + p.price * p.quantity, 0) +
    cart.customPizzas.reduce((sum, c) => sum + c.price * c.quantity, 0);

  await cart.save();
  res.json(cart);
});

app.patch("/cart/incrementPizzaInCart/:pizzaId", async (req, res) => {
  const pizzaId = req.params.pizzaId;
  let userId = null;

  const token = req.cookies?.token;
  if (token) {
    try {
      const data = jwt.verify(token, "MY_SECRET_KEY");
      userId = data.id;
    } catch (err) {}
  }

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const p = cart.pizzas.find((x) => x.pizzaId.toString() === pizzaId);

    if (!p) {
      return res.status(404).json({ error: "Pizza not found in cart" });
    }

    p.quantity += 1;

    const pizzasTotal = cart.pizzas.reduce(
      (sum, x) => sum + x.price * x.quantity,
      0
    );

    const customPizzasTotal = cart.customPizzas.reduce(
      (sum, x) => sum + x.price * x.quantity,
      0
    );

    cart.total = pizzasTotal + customPizzasTotal;

    await cart.save();

    res.json(cart);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.patch("/cart/decrementPizzaInCart/:pizzaId", async (req, res) => {
  const pizzaId = req.params.pizzaId;
  let userId = null;

  const token = req.cookies?.token;
  if (token) {
    try {
      const data = jwt.verify(token, "MY_SECRET_KEY");
      userId = data.id;
    } catch (err) {}
  }

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const p = cart.pizzas.find((x) => x.pizzaId.toString() === pizzaId);

    if (!p) {
      return res.status(404).json({ error: "Pizza not found in cart" });
    }

    p.quantity -= 1;

    const pizzasTotal = cart.pizzas.reduce(
      (sum, x) => sum + x.price * x.quantity,
      0
    );

    const customPizzasTotal = cart.customPizzas.reduce(
      (sum, x) => sum + x.price * x.quantity,
      0
    );

    cart.total = pizzasTotal + customPizzasTotal;

    await cart.save();

    res.json(cart);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.delete("/cart/deletePizzaFromCart/:pizzaId", async (req, res) => {
  const { pizzaId } = req.params;

  let userId = null;

  const token = req.cookies?.token;
  if (token) {
    try {
      const data = jwt.verify(token, "MY_SECRET_KEY");
      userId = data.id;
    } catch (err) {}
  }

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    cart.pizzas = cart.pizzas.filter((p) => p.pizzaId.toString() !== pizzaId);

    const pizzasTotal = cart.pizzas.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );

    const customPizzasTotal = cart.customPizzas.reduce(
      (sum, c) => sum + c.price * c.quantity,
      0
    );

    cart.total = pizzasTotal + customPizzasTotal;

    await cart.save();

    res.json(cart);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/cart/getSelectedPizzas", async (req, res) => {
  try {
    const token = req.cookies?.token;
    let userId = null;

    if (token) {
      try {
        const data = jwt.verify(token, "MY_SECRET_KEY");
        userId = data.id;
      } catch (err) {}
    }

    const cart = await findOrCreateCart(userId);

    const selectedPizzas = cart.pizzas.map((pizza) => pizza.pizzaId);
    res.json(selectedPizzas);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.post("/cart/addCustomPizzaToCart", async (req, res) => {
  const { basePizzaId, selectedIngredients } = req.body;

  try {
    const token = req.cookies?.token;
    let userId = null;
    if (token) {
      try {
        const data = jwt.verify(token, "MY_SECRET_KEY");
        userId = data.id;
      } catch (err) {
        console.log("Invalid token, using guest cart");
      }
    }

    let cart = await findOrCreateCart(userId);

    const pizza = await pizzas.findById(basePizzaId);
    if (!pizza) return res.status(404).json({ error: "Pizza not found" });

    const myPizza = {
      pizzaId: pizza._id,
      explicitId: pizza.id,
      type: pizza.type,
      price: pizza.price,
      name: pizza.name,
      image: pizza.image,
      description: pizza.description,
      ingredients: pizza.ingredients,
      topping: pizza.topping,
      quantity: 1,
    };

    const selectedIngredientsObjects = await Promise.all(
      selectedIngredients.map((ing) => ingredients.findById(ing))
    );

    const customSelectedIngredients = selectedIngredientsObjects.map((ing) => ({
      ingredientId: ing._id,
      explicitId: ing.id,
      tname: ing.tname,
      price: ing.price,
      image: ing.image,
    }));

    let total = selectedIngredientsObjects.reduce(
      (sum, ing) => sum + ing.price,
      0
    );
    total += pizza.price;

    cart.customPizzas.push({
      basePizza: myPizza,
      ingredients: customSelectedIngredients,
      price: total,
      quantity: 1,
    });

    const pizzasTotal = cart.pizzas.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );
    const customPizzasTotal = cart.customPizzas.reduce(
      (sum, c) => sum + c.price * c.quantity,
      0
    );
    cart.total = pizzasTotal + customPizzasTotal;

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
});

app.delete("/cart/deleteCustomPizzaFromCart/:id", async (req, res) => {
  const customId = req.params.id;

  let userId = null;

  const token = req.cookies?.token;
  if (token) {
    try {
      const data = jwt.verify(token, "MY_SECRET_KEY");
      userId = data.id;
    } catch (err) {}
  }

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    cart.customPizzas = cart.customPizzas.filter(
      (p) => p._id.toString() !== customId
    );

    const pizzasTotal = cart.pizzas.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );

    const customPizzasTotal = cart.customPizzas.reduce(
      (sum, c) => sum + c.price * c.quantity,
      0
    );

    cart.total = pizzasTotal + customPizzasTotal;

    await cart.save();

    res.json(cart);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.patch("/cart/incrementCustomPizzaInCart/:id", async (req, res) => {
  const id = req.params.id;

  let userId = null;

  const token = req.cookies?.token;
  if (token) {
    try {
      const data = jwt.verify(token, "MY_SECRET_KEY");
      userId = data.id;
    } catch (err) {}
  }

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const tempPizza = cart.customPizzas.find(
      (pizza) => pizza._id.toString() === id
    );

    if (!tempPizza) {
      return res.status(404).json({ error: "Custom pizza not found" });
    }

    tempPizza.quantity += 1;

    const pizzasTotal = cart.pizzas.reduce(
      (sum, p) => sum + p.quantity * p.price,
      0
    );

    const customPizzasTotal = cart.customPizzas.reduce(
      (sum, c) => sum + c.quantity * c.price,
      0
    );

    cart.total = pizzasTotal + customPizzasTotal;

    await cart.save();

    res.json(cart);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.patch("/cart/decrementCustomPizzaInCart/:id", async (req, res) => {
  const id = req.params.id;

  let userId = null;

  const token = req.cookies?.token;
  if (token) {
    try {
      const data = jwt.verify(token, "MY_SECRET_KEY");
      userId = data.id;
    } catch (err) {}
  }

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const tempPizza = cart.customPizzas.find(
      (pizza) => pizza._id.toString() === id
    );

    if (!tempPizza) {
      return res.status(404).json({ error: "Custom pizza not found" });
    }

    tempPizza.quantity -= 1;

    if (tempPizza.quantity <= 0) {
      cart.customPizzas = cart.customPizzas.filter(
        (pizza) => pizza._id.toString() !== id
      );
    }

    const pizzasTotal = cart.pizzas.reduce(
      (sum, p) => sum + p.quantity * p.price,
      0
    );

    const customPizzasTotal = cart.customPizzas.reduce(
      (sum, c) => sum + c.quantity * c.price,
      0
    );

    cart.total = pizzasTotal + customPizzasTotal;

    await cart.save();

    res.json(cart);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.post("/order/place", async (req, res) => {
  const { name, phone, address } = req.body;

  let userId = null;

  const token = req.cookies?.token;
  if (token) {
    try {
      const data = jwt.verify(token, "MY_SECRET_KEY");
      userId = data.id;
    } catch (err) {
      console.log("Invalid token");
    }
  }

  try {
    const cart = await Cart.findOne({ userId });

    if (!cart) return res.json({ message: "Cart not found" });

    const order = new Order({
      userId,
      customerName: name,
      phone,
      address,
      pizzas: cart.pizzas,
      customPizzas: cart.customPizzas,
      totalAmount: cart.total,
      createdAt: new Date(),
    });

    await order.save();

    cart.pizzas = [];
    cart.customPizzas = [];
    cart.total = 0;
    await cart.save();

    res.json({ message: "Order placed successfully", order });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/order/getAllOrdersOfUser", async (req, res) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.json([]);
  }

  try {
    const data = jwt.verify(token, "MY_SECRET_KEY");
    const userId = data.id;

    const orders = await Order.find({ userId });

    res.json(orders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/user/registerUser", async (req, res) => {
  const { name, phone, address, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      phone,
      address,
      email,
      password: hashedPassword,
    });

    await user.save();

    return res.json({ message: "Registration successful" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

app.post("/user/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: email });
    if (!user) return res.json({ message: "User not found" });

    const matched = await bcrypt.compare(password, user.password);

    if (!matched) return res.json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      "MY_SECRET_KEY",
      { expiresIn: "24h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    res.json({ message: "Login successful" });
  } catch (err) {
    console.log(err);
  }
});

app.get("/user/profile", (req, res) => {
  const token = req.cookies.token;
  if (!token) return res.json(null);

  jwt.verify(token, "MY_SECRET_KEY", async (err, data) => {
    if (err) return res.json(null);

    const user = await User.findById(data.id).select("-password");
    return res.json(user);
  });
});

app.post("/user/logout", (req, res) => {
  res
    .cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
      sameSite: "lax",
    })
    .json({ message: "Logged out" });
});

app.listen(7000, () => {
  console.log("App listening at 7000");
});
