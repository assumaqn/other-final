import { useState, useRef } from "react";
import SelectedBook from "./SelectedBook";
import SearchBookList from "./SearchBookList";

function BookSearchInput({ books, onSelect }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const containerRef = useRef(null);

  const filtered = books.filter((b) =>
    b.book_name.toLowerCase().includes(query.toLowerCase()),
  );
  function handleSelect(book) {
    setQuery(book.book_name);
    setSelectedBook(book);
    setOpen(false);
    onSelect?.(book);
  }

  return (
    <div className="w-full max-w-lg">
      <p className="mb-5 text-sm text-gray-500">
        Search a book and add new units to inventory.
      </p>

      {/* Search field */}
      <label className="mb-1 block text-sm font-medium text-gray-700">
        Search book
      </label>
      <div ref={containerRef} className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
          🔍
        </span>
        <input
          type="text"
          value={query}
          placeholder=""
          autoComplete="off"
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedBook(null);

            setOpen(true);
          }}
          onFocus={() => query && setOpen(true)}
          className="w-full rounded-lg border border-red-800 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-800 outline-none transition focus:ring-2 focus:ring-red-800/20"
        />

        {/* Dropdown */}
        {open && query && (
          <SearchBookList filtered={filtered} handleSelect={handleSelect} />
        )}
      </div>

      {/* Selected book card */}
      {selectedBook && <SelectedBook selectedBook={selectedBook} />}

      {/* Quantity */}
      <label className="mb-1 mt-5 block text-sm font-medium text-gray-700">
        Quantity
      </label>
      <input
        type="number"
        min={1}
        defaultValue={1}
        className="w-28 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-red-800 focus:ring-2 focus:ring-red-800/20"
      />
    </div>
  );
}

export default BookSearchInput;
