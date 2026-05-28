import { useBooks } from "../Admin-booking/useBooks";

export function InventoryReport() {
  const columns = ["Book", "Category", "Qty", "Price", "Date Added"];
  const { data: Books } = useBooks();
  console.log(Books);
  return (
    <>
      <thead className="border-b">
        <tr>
          {columns.map((col) => (
            <th
              key={col}
              className="px-3 py-4 text-left font-medium text-gray-800"
            >
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Books?.map((book, i) => (
          <tr key={i} className="hover:bg-muted/50 border-b">
            <td className="px-3 py-3">
              <div className="items-right">
                <span className="font-medium">{book.book_name}</span>
              </div>
            </td>

            <td className="px-3 py-2">
              <span className="rounded bg-slate-200 px-2 py-1 text-xs">
                {book.category_id?.name}
              </span>
            </td>

            <td className="px-3 py-2 text-left">{book.qty}</td>

            <td className="px-3 py-2 text-left">{book.price}</td>

            <td className="text-muted-foreground px-3 py-2">
              {book.date_added?.split("T")[0]}
            </td>
          </tr>
        ))}
      </tbody>
    </>
  );
}
