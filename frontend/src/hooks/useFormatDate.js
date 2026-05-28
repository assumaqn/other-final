import { useMemo } from "react";
import { format } from "date-fns";

const DEFAULT_DAYS = [
  { name: "Mon", sales: 0 },
  { name: "Tue", sales: 0 },
  { name: "Wed", sales: 0 },
  { name: "Thu", sales: 0 },
  { name: "Fri", sales: 0 },
  { name: "Sat", sales: 0 },
  { name: "Sun", sales: 0 },
];

export function useFormatSalesData(transactions) {
  const formattedData = useMemo(() => {
    if (!transactions) return DEFAULT_DAYS;

    const grouped = Object.fromEntries(DEFAULT_DAYS.map((d) => [d.name, 0]));

    transactions.forEach((t) => {
      const day = format(new Date(t.created_at), "EEE");

      const price = t?.book_id?.price || 0;
      const qty = t?.qty_removed || 0;

      const revenue = qty * price;

      if (grouped[day] !== undefined) {
        grouped[day] += revenue;
      }
    });

    return DEFAULT_DAYS.map((d) => ({
      name: d.name,
      sales: grouped[d.name],
    }));
  }, [transactions]);

  return formattedData;
}
