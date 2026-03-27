const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/swetha_bookstore")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Book Schema
const Book = mongoose.model("Book", {
  title: String,
  price: Number,
  image: String
});

// User Schema
const User = mongoose.model("User", {
  username: String,
  password: String
});

// Cart Schema
const Cart = mongoose.model("Cart", {
  username: String,
  title: String,
  price: Number
});

// Login
app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if(user) res.json("success");
  else res.json("fail");
});

// Get Books
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Search Books
app.get("/search/:name", async (req, res) => {
  const books = await Book.find({
    title: { $regex: req.params.name, $options: "i" }
  });
  res.json(books);
});

// Recommend Books (Simple ML Logic)
app.get("/recommendbook/:name", async (req, res) => {
  const books = await Book.find();
  const name = req.params.name.toLowerCase();

  const recommended = books.filter(book =>
    book.title.toLowerCase().includes(name)
  );

  res.json(recommended);
});

// Add to Cart
app.post("/addcart", async (req, res) => {
  await Cart.create(req.body);
  res.json("Added to cart");
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});