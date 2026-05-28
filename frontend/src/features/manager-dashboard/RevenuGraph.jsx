import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useFormatSalesData } from "../../hooks/useFormatDate";
import { useSales } from "./useSales";

function RevenuGraph() {
  const { sales } = useSales();

  const chartData = useFormatSalesData(sales);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) return null;

    const value = payload[0].value;

    return (
      <div className="rounded-md border bg-white p-3 shadow-md">
        <p className="text-sm font-medium text-gray-700">{label}</p>
        <p className="text-sm text-green-600">
          Revenue: ${Number(value).toLocaleString()}
        </p>
      </div>
    );
  };
  return (
    <div className="bg-card text-card-foreground rounded-xl border p-5 shadow">
      <h3 className="mb-3 text-lg font-semibold">Daily Revenue</h3>

      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData ?? []}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip content={CustomTooltip} />

            <Line
              type="monotone"
              dataKey="sales"
              stroke="#3b82f6"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenuGraph;
