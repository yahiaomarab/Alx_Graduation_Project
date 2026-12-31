function SearchBar({ query, setQuery, onSearch }) {
  return (
    <div className="mx-auto mb-6 flex max-w-2xl overflow-hidden rounded-full bg-white shadow-md ring-1 ring-stone-200 focus-within:ring-2 focus-within:ring-amber-500">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
        className="flex-grow px-5 py-3 text-stone-900 outline-none"
        placeholder="Search books by title..."
        aria-label="Search books by title"
      />
      <button
        onClick={onSearch}
        className="bg-amber-600 px-6 py-3 font-semibold text-white transition hover:bg-amber-700"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
