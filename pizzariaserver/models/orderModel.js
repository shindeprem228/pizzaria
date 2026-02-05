const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: false,
  },
  customerName: String,
  phone: String,
  address: String,

  pizzas: [],
  customPizzas: [],

  totalAmount: Number,
  createdAt: { type: Date, default: Date.now },
});

const orderModel = mongoose.model("order", orderSchema);
module.exports = orderModel;
