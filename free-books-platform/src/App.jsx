import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import BookDetails from "./components/BookDetails";

function App() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      <header className="bg-gradient-to-r from-amber-700 via-amber-600 to-orange-500 text-white shadow-md">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center">
          <Link to="/" className="inline-block">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">📚 Free Books Platform</h1>
          </Link>
          <p className="mt-2 text-sm text-amber-50 sm:text-base">
            Discover free books, covers and details via the Open Library API
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book/:olid" element={<BookDetails />} />
        </Routes>
      </main>
      <footer className="pb-8 pt-2 text-center text-xs text-stone-500">
        Data from Open Library · ALX Graduation Project by Yahia Omar
      </footer>
    </div>
  );
}

export default App;
