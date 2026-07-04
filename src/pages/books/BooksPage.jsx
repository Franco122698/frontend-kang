import { useEffect, useMemo, useState } from "react";
import { createBook, deleteBook, getBooks } from "../../services/api";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    year: "",
    genre: "",
  });

  useEffect(() => {
    const loadBooks = async () => {
      try {
        const response = await getBooks();
        setBooks(response.data || []);
      } catch (error) {
        console.error("Failed to load books", error);
      }
    };

    loadBooks();
  }, []);

  const totalBooks = useMemo(() => books.length, [books]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await createBook({ ...form, year: Number(form.year) });
      setBooks((prev) => [...prev, response.data]);
      setForm({ title: "", author: "", year: "", genre: "" });
    } catch (error) {
      console.error("Failed to create book", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((book) => book.id !== id));
    } catch (error) {
      console.error("Failed to delete book", error);
    }
  };

  return (
    <div className="page-card">
      <div className="page-heading">
        <div>
          <h1>Books</h1>
          <p className="muted-text">Manage your library catalog.</p>
        </div>
        <div className="pill">{totalBooks} books</div>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Title"
          required
        />
        <input
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          placeholder="Author"
          required
        />
        <input
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          placeholder="Year"
          required
        />
        <input
          value={form.genre}
          onChange={(e) => setForm({ ...form, genre: e.target.value })}
          placeholder="Genre"
          required
        />
        <button type="submit" className="btn btn-primary">
          Add book
        </button>
      </form>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Year</th>
              <th>Genre</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.year}</td>
                <td>{book.genre}</td>
                <td>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleDelete(book.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
