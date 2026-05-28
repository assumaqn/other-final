import { useTransaction } from "../Admin-booking/useTransaction";

function TransactionReport() {
  const cols = ["Book", "Type", "Qty", "By", "Date"];

  const { data: transactions } = useTransaction();

  console.log(transactions);
  return (
    <>
      <thead className="border-b">
        <tr>
          {cols.map((col) => (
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
        {transactions?.map((t, i) => (
          <tr key={i} className="hover:bg-muted/50 border-b">
            {/* Book */}
            <td className="px-3 py-3 font-medium">{t.book_id?.book_name}</td>

            {/*stock-in / stock-out) */}
            <td className="px-3 py-2">
              <span
                className={`rounded px-2 py-1 text-xs capitalize ${t.type == "stock-In" ? "bg-green-400" : "bg-slate-200"}`}
              >
                {t.type}
              </span>
            </td>

            {/* Qty */}
            <td className="px-3 py-2 text-left">{t.qty}</td>
            {/* user */}
            <td className="px-3 py-2 text-left">{t.action_by?.name}</td>

            {/* Date */}
            <td className="text-muted-foreground px-3 py-2">
              {t.created_at?.split("T")[0]}
            </td>
          </tr>
        ))}
      </tbody>
    </>
  );
}

export default TransactionReport;
