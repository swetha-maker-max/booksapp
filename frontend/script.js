
// Load books from MongoDB
fetch("http://localhost:5000/books")
.then(res => res.json())
.then(data => displayBooks(data));

// Display books
function displayBooks(data){
  let output = "";

  data.forEach(book => {
    output += `
    <div class="book">
      <img src="${book.image}">
      <h3>${book.title}</h3>
      <p>₹${book.price}</p>
      <button onclick="addToCart('${book.title}', ${book.price})">
        Add to Cart
      </button>
    </div>
    `;
  });

  document.getElementById("books").innerHTML = output;
}

// Add to cart
function addToCart(title, price){
  fetch("http://localhost:5000/addcart", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: "swetha",
      title: title,
      price: price
    })
  });

  alert("Added to cart");
}

// Google Books Search
function searchBook() {
  let name = document.getElementById("search").value;

  fetch("https://www.googleapis.com/books/v1/volumes?q=" + name)
    .then(res => res.json())
    .then(data => {
      let output = "";

      data.items.forEach(book => {
        let title = book.volumeInfo.title;
        let img = book.volumeInfo.imageLinks ?
                  book.volumeInfo.imageLinks.thumbnail :
                  "";

        output += `
        <div class="book">
          <img src="${img}">
          <h3>${title}</h3>
          <button onclick="addToCart('${title}', 500)">
            Add to Cart
          </button>
        </div>`;
      });

      document.getElementById("books").innerHTML = output;
    });
}