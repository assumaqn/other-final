import { formatCurrency } from "../../utility/formatCurrency";
import { useSales } from "../manager-dashboard/useSales";

export function SalesReport() {
  const columns = ["Book", "Quantity", "Price", "Total", "Date of Sale"];

  const { sales: transactions } = useSales();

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
        {transactions?.map((sale, i) => (
          <tr key={i} className="hover:bg-muted/50 border-b">
            {/* Book */}
            <td className="px-3 py-3">
              <span className="font-medium">{sale.book_id?.book_name}</span>
            </td>

            {/* Quantity */}
            <td className="px-3 py-2 text-left">{sale.qty_removed}</td>

            {/* Price */}
            <td className="px-3 py-2 text-left">
              {formatCurrency(sale.book_id?.price)}
            </td>

            {/* Total */}
            <td className="px-3 py-2 text-left font-medium">
              {formatCurrency(sale.qty_removed * sale.book_id?.price)}
            </td>

            {/* Date */}
            <td className="text-muted-foreground px-3 py-2">
              {sale.created_at?.split("T")[0]}
            </td>
          </tr>
        ))}
      </tbody>
    </>
  );
}
