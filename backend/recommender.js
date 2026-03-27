function recommendBooks(books, price) {
  return books.filter(book => Math.abs(book.price - price) < 300);
}

module.exports = recommendBooks;