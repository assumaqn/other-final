import LowStock from "./LowStock";
import RecentActivity from "./RecentActivity";

function DashBoardmessage() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <LowStock />
      <RecentActivity />
    </div>
  );
}

export default DashBoardmessage;
