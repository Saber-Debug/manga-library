import { Link } from "react-router-dom";
import books from "../data/books";
import BookCard from "../components/BookCard";
import Clock from "../components/Clock";
import Counter from "../components/Counter";

function Books() {
  return (
    <div className="container mt-4">
      <Link to="/" className="btn btn-primary btn-sm me-2">
        Home
      </Link>

      <Link to="/books" className="btn btn-secondary btn-sm">
        Books
      </Link>

      <Clock />

      <Counter />

      <h2 className="mt-4 mb-3">รายการหนังสือ</h2>

      <div className="row">
        {books.map((book) => (
          <div className="col-md-3 mb-4" key={book.id}>
            <BookCard
              title={book.title}
              author={book.author}
              price={book.price}
              cover={book.cover}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;