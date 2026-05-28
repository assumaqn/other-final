function SelectedBook({ selectedBook }) {
  return (
    <div className="mt-2 rounded-xl border border-gray-200 bg-white px-4 py-3">
      <p className="text-sm font-medium text-gray-800">
        {selectedBook.book_name}
      </p>
      <p className="mt-0.5 text-xs text-gray-400">
        {selectedBook.categories?.name} · ISBN {selectedBook.isbn} ·{" "}
        {selectedBook.qty} in stock
      </p>
    </div>
  );
}

export default SelectedBook;
