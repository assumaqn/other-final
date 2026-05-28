import { useState, useRef } from "react";

export function BookSearchInput({ books, onSelect }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const containerRef = useRef(null);

  const filtered = books.filter((book) =>
    book.book_name.toLowerCase().includes(query.toLowerCase()),
  );

  function handleSelect(book) {
    setQuery(book.book_name);
    setSelectedBook(book);
    setOpen(false);
    onSelect(book);
  }

  return (
    <div ref={containerRef} className="relative">
      <input
        type="text"
        value={query}
        placeholder="Search by title or ISBN"
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        className="focus:ring-ring flex h-9 w-full rounded-md border bg-transparent py-1 pl-9 pr-3 text-sm shadow-sm outline-none transition focus:ring-2"
      />

      {open && query && (
        <ul className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-gray-200 opacity-100 shadow-md">
          {filtered.length === 0 ? (
            <li className="text-muted-foreground px-3 py-2 text-center text-sm italic">
              No books found
            </li>
          ) : (
            filtered.map((book) => (
              <li
                key={book.isbn}
                onClick={() => handleSelect(book)}
                className="flex cursor-pointer items-center justify-between border-b px-3 py-2.5 text-sm"
              >
                <span className="font-medium">{book.book_name}</span>
              </li>
            ))
          )}
        </ul>
      )}

      {selectedBook && (
        <div className="bg-muted mt-2 flex items-center justify-between rounded-md border bg-gray-100 p-3 text-sm">
          <p className="font-medium">{selectedBook.book_name}</p>
          <p className="text-muted-foreground mt-0.5 text-xs">
            {selectedBook.qty} in stock
          </p>
        </div>
      )}
    </div>
  );
}
