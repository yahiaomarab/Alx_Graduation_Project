import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "./SearchBar";
import BookList from "./BookList";

function Home() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("harry potter");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchBooks = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`https://openlibrary.org/search.json?title=${query}`);
      setBooks(response.data.docs.slice(0, 15)); // show first 15 books
    } catch (err) {
      setError("Failed to fetch books. Try again later.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div>
      <SearchBar query={query} setQuery={setQuery} onSearch={fetchBooks} />
      {loading && <p className="py-10 text-center font-medium text-amber-700">Loading books…</p>}
      {error && <p className="mx-auto mb-4 max-w-2xl rounded-lg bg-red-50 px-4 py-3 text-center text-red-600 ring-1 ring-red-200">{error}</p>}
      {!loading && books.length > 0 && (
        <p className="mb-4 text-sm text-stone-500">Showing {books.length} results</p>
      )}
      <BookList books={books} />
    </div>
  );
}

export default Home;
