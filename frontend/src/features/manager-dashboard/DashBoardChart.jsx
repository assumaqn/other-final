import CatagoryChart from "./CatagoryChart";
import RevenuGraph from "./RevenuGraph";

function DashBoardChart() {
  return (
    <div className="grid grid-cols-[1fr_1fr] gap-6">
      <RevenuGraph />
      <CatagoryChart />
    </div>
  );
}

export default DashBoardChart;
