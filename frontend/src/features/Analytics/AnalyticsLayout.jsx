import CatagoryChart from "../manager-dashboard/CatagoryChart";
import RevenuGraph from "../manager-dashboard/RevenuGraph";
import RevenueCatagory from "./RevenueCatagory";

function AnalyticsLayout() {
  return (
    <div className="grid grid-cols-[1fr_1fr] gap-6">
      <RevenuGraph />
      <CatagoryChart />
      <RevenueCatagory />
    </div>
  );
}

export default AnalyticsLayout;
