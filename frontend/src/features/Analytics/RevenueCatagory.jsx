import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { useRevenueByCategory } from "./useRevenueByCategory";

const COLORS = [
  "#3b82f6",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#f97316",
];

function RevenueBarChart() {
  const { chartData, categories, isLoading } = useRevenueByCategory();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="bg-card text-card-foreground col-span-2 rounded-xl border p-5 shadow">
      <h3 className="mb-4 text-lg font-semibold">
        Revenue by Category (Monthly)
      </h3>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            barGap={4} // ✅ small gap between bars in same group
            barCategoryGap="20%" // gap between month groups
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
            <Legend />
            {categories.map((category, index) => (
              <Bar
                key={category}
                dataKey={category}
                fill={COLORS[index % COLORS.length]}
                barSize={30}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenueBarChart;
