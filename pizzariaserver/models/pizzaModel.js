const mongoose = require("mongoose");

const pizzaSchema = new mongoose.Schema({
  id: Number,
  type: String,
  price: Number,
  name: String,
  image: String,
  description: String,
  ingredients: [String],
  topping: [String],
});

const pizzaModel = mongoose.model("pizza", pizzaSchema);

module.exports = pizzaModel;
