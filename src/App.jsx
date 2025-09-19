import { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import AddBookForm from "./components/AddBookForm";
import "./index.css";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "1984", author: "George Orwell" },
    { id: 2, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const handleAddBook = (title, author) => {
    if (title && author) {
      const newBook = {
        id: Date.now(),
        title,
        author,
      };
      setBooks([...books, newBook]);
    }
  };

  const handleRemoveBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <h2>Library Management</h2>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <AddBookForm onAddBook={handleAddBook} />
      <BookList books={filteredBooks} onRemoveBook={handleRemoveBook} />
    </div>
  );
}

export default App;