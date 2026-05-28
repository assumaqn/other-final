import ReportDetail from "./ReportDetail";
import ReportHeader from "./ReportHeader";

function ReportLayout() {
  return (
    <div className="space-y-6 p-4">
      <ReportHeader />
      <ReportDetail />
    </div>
  );
}

export default ReportLayout;
