const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  username: String,
  title: String,
  price: Number
});

module.exports = mongoose.model("Cart", CartSchema);