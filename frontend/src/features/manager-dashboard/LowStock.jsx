import { useBooks } from "../Admin-booking/useBooks";
import { CiBoxList } from "react-icons/ci";

function LowStock() {
  const { data: books = [], isLoading } = useBooks();

  const lowStock = books.filter((book) => book.qty <= 5);

  if (isLoading) return <p>Loading......</p>;

  return (
    <div className="bg-card text-card-foreground rounded-xl border p-5 shadow">
      <h3 className="mb-4 text-xl">Low Stock Alerts</h3>

      {lowStock.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 py-10 text-center text-sm text-gray-500">
          <CiBoxList className="text-3xl text-gray-400" />
          <p>No low stock items detected</p>
          <span className="text-xs text-gray-400">
            All inventory levels are within safe range
          </span>
        </div>
      ) : (
        <ul className="divide-y">
          {lowStock.map((book) => (
            <li
              key={book._id}
              className="flex items-center justify-between py-3"
            >
              <div className="min-w-0">
                <p className="text-sm text-gray-500">{book?.book_name}</p>
              </div>

              <div className="inline-flex items-center rounded-md bg-red-400 px-2.5 py-0.5 text-xs text-gray-900">
                {book?.qty} left
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LowStock;
