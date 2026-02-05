const mongoose = require("mongoose");

const pizzaCartItemSchema = new mongoose.Schema({
  pizzaId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "pizza",
    required: true,
  },
  explicitId: Number,
  type: String,
  price: Number,
  name: String,
  image: String,
  description: String,
  ingredients: [String],
  topping: [String],
  quantity: {
    type: Number,
    default: 1,
  },
});

const customPizzaCartItemSchema = new mongoose.Schema({
  basePizza: pizzaCartItemSchema,
  ingredients: [
    {
      ingredientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ingredient",
        required: true,
      },
      explicitId: Number,
      tname: String,
      price: Number,
      image: String,
    },
  ],
  price: {
    type: Number,
    default: 0,
  },
  quantity: {
    type: Number,
    default: 1,
  },
});

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    default: null,
  },
  pizzas: [pizzaCartItemSchema],
  customPizzas: [customPizzaCartItemSchema],
  total: {
    type: Number,
    default: 0,
  },
});

const cartModel = mongoose.model("cart", cartSchema);

module.exports = cartModel;
