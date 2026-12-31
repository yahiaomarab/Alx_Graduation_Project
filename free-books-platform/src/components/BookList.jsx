import BookCard from "./BookCard";

function BookList({ books }) {
  if (!books.length)
    return (
      <p className="py-10 text-center text-stone-500">
        No books found. Try another title.
      </p>
    );

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {books.map((book) => (
        <BookCard key={book.key} book={book} />
      ))}
    </div>
  );
}

export default BookList;
