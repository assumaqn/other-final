import { useSearchParams } from "react-router-dom";
import { InventoryReport } from "./InventoryReport";
import LowStockReport from "./LowStockReport";
import { SalesReport } from "./SalesReport";
import TransactionReport from "./TransactionReport";

function ReportTables() {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get("report") || "Inventory";

  return (
    <div className="mt-5 rounded-md border">
      <div className="relative w-full overflow-auto">
        {activeTab === "Inventory" && (
          <table id="report-table" className="w-full caption-bottom text-sm">
            <InventoryReport />
          </table>
        )}

        {activeTab === "Movements" && (
          <table id="report-table" className="w-full caption-bottom text-sm">
            <TransactionReport />
          </table>
        )}

        {activeTab === "Sales" && (
          <table id="report-table" className="w-full caption-bottom text-sm">
            <SalesReport />
          </table>
        )}
        {activeTab === "Low Stock" && (
          <table id="report-table" className="w-full caption-bottom text-sm">
            <LowStockReport />
          </table>
        )}
      </div>
    </div>
  );
}
export default ReportTables;
