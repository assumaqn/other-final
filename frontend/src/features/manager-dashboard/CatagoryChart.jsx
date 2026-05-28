import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useBooks } from "../Admin-booking/useBooks";

const COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#84cc16",
  "#f97316",
  "#ec4899",
  "#14b8a6",
];

function CatagoryChart() {
  const { data: books = [] } = useBooks();

  // Count books by category
  const categoryMap = books.reduce((acc, book) => {
    const categoryName = book.category_id?.name || "Unknown";

    if (!acc[categoryName]) {
      acc[categoryName] = 0;
    }

    acc[categoryName] += 1;

    return acc;
  }, {});

  // Convert to chart format
  const chartData = Object.entries(categoryMap).map(
    ([category, count], index) => ({
      duration: category,
      value: count,
      color: COLORS[index % COLORS.length],
    }),
  );

  return (
    <div className="bg-card text-card-foreground rounded-xl border p-5 shadow">
      <h3 className="mb-3 text-lg font-semibold">By Categories</h3>

      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="duration"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.duration}
                  fill={entry.color}
                  stroke={entry.color}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend
              verticalAlign="middle"
              align="right"
              layout="vertical"
              iconSize={10}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default CatagoryChart;
