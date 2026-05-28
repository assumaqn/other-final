import { useBooks } from "../Admin-booking/useBooks";

export default function LowStockReport() {
  const columns = ["Book Name", "Quantity Left"];

  const { data: books = [] } = useBooks();

  const lowStock = books.filter((book) => book.qty <= 5);

  if (lowStock.length === 0) {
    return (
      <div className="rounded-lg border bg-white p-6 text-center text-gray-500">
        There is no low stock at the moment
      </div>
    );
  }

  return (
    <>
      <thead className="border-b bg-gray-50">
        <tr>
          {columns.map((col) => (
            <th
              key={col}
              className="px-4 py-3 text-left text-sm font-semibold text-gray-700"
            >
              {col}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {lowStock.length === 0 ? (
          <tr>
            <td
              colSpan={2}
              className="px-4 py-8 text-center text-sm text-gray-500"
            >
              There is no low stock at the moment
            </td>
          </tr>
        ) : (
          lowStock.map((book) => (
            <tr
              key={book._id}
              className="border-b transition-colors hover:bg-gray-50"
            >
              {/* Book Name */}
              <td className="px-4 py-3 font-medium text-gray-800">
                {book.book_name}
              </td>

              {/* Quantity Left */}
              <td className="px-4 py-3">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                    book.qty <= 2
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {book.qty} left
                </span>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </>
  );
}
