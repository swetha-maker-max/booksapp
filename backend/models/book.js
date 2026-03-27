const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: String,
  price: Number,
  image: String
});

module.exports = mongoose.model("Book", BookSchema);