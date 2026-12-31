import { Link } from "react-router-dom";

function BookCard({ book }) {
  const olid = book.cover_edition_key || book.edition_key?.[0];

  return (
    <Link to={`/book/${olid}`} className="group block">
      <article className="h-full overflow-hidden rounded-2xl bg-white shadow ring-1 ring-stone-200 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-xl">
        <div className="relative bg-stone-200">
          <img
            className="h-80 w-full object-cover object-top"
            src={`https://covers.openlibrary.org/b/olid/${olid}-M.jpg`}
            alt={book.title}
            loading="lazy"
          />
          {book.first_publish_year && (
            <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">
              {book.first_publish_year}
            </span>
          )}
        </div>
        <div className="p-4">
          <h2 className="mb-1 line-clamp-2 text-lg font-semibold leading-snug group-hover:text-amber-700">
            {book.title}
          </h2>
          <p className="line-clamp-1 text-sm text-stone-500">
            {book.author_name?.join(", ") || "Unknown author"}
          </p>
        </div>
      </article>
    </Link>
  );
}

export default BookCard;
