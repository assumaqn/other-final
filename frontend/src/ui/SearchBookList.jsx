function SearchBookList({ filtered, handleSelect }) {
  return (
    <ul className="absolute z-50 mt-1 max-h-72 w-full overflow-auto rounded-xl border border-gray-200 bg-white shadow-lg">
      {filtered.length === 0 ? (
        <li className="px-4 py-3 text-center text-sm italic text-gray-400">
          No books found
        </li>
      ) : (
        filtered.map((book) => (
          <li
            key={book.isbn}
            onMouseDown={() => handleSelect(book)}
            className={`flex cursor-pointer items-center justify-between border-b border-gray-100 px-4 py-3 text-sm transition last:border-0`}
          >
            <span className="text-gray-800">{book.book_name}</span>
            <span className="ml-4 whitespace-nowrap text-xs text-gray-400">
              {book.isbn} · {book.qty} in stock
            </span>
          </li>
        ))
      )}
    </ul>
  );
}

export default SearchBookList;
