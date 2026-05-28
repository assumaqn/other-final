function BookDetailBody({ book }) {
  const bookMeta = [
    {
      label: "Price",
      value: book?.price,
    },
    {
      label: "Qty",
      value: book?.qty,
    },
    {
      label: "ISBN",
      value: book?.isbn,
    },
    {
      label: "Added",
      value: book?.date_added
        ? new Date(book.date_added).toLocaleDateString()
        : "-",
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {bookMeta.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition hover:border-violet-200 hover:bg-white hover:shadow-sm"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {item.label}
          </p>

          <p className="mt-2 text-lg font-semibold text-gray-800">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default BookDetailBody;
