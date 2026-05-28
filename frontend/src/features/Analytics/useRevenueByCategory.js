import { useSales } from "../manager-dashboard/useSales";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function useRevenueByCategory() {
  const { sales, isLoading, error } = useSales();

  const saleSales = sales.filter((sale) => sale.reason === "sale");

  const categories = [
    ...new Set(saleSales.map((sale) => sale.book_id?.category_id?.name)),
  ].filter(Boolean);

  const revenueMap = {};

  months.forEach((month) => {
    revenueMap[month] = { month };
    categories.forEach((cat) => {
      revenueMap[month][cat] = 0;
    });
  });

  saleSales.forEach((sale) => {
    const date = new Date(sale.created_at);
    const month = months[date.getMonth()];
    const category = sale.book_id?.category_id?.name;
    const revenue = sale.qty_removed * sale.book_id?.price;

    if (month && category) {
      revenueMap[month][category] += revenue;
    }
  });

  const chartData = Object.values(revenueMap)
    .filter((monthData) => categories.some((cat) => monthData[cat] > 0))
    .sort((a, b) => months.indexOf(a.month) - months.indexOf(b.month));

  return { chartData, categories, isLoading, error };
}
