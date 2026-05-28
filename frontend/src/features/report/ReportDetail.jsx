import { useSearchParams } from "react-router-dom";
import * as XLSX from "xlsx";
import Button from "../../ui/Button";
import ReportTables from "./ReportTables";

const tabs = ["Inventory", "Sales", "Movements", "Low Stock"];

function ReportDetail() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = searchParams.get("report") || "Inventory";

  function handleParams(type) {
    searchParams.set("report", type);
    setSearchParams(searchParams);
  }
  function handleExport() {
    // convert html table to workbook
    const table = document.getElementById("report-table");

    console.log(table);
    const workbook = XLSX.utils.table_to_book(table, {
      sheet: activeTab,
    });

    // download excel file
    XLSX.writeFile(
      workbook,
      `${activeTab.toLowerCase().replace(" ", "-")}-report.xlsx`,
    );
  }

  return (
    <div className="rounded-xl border bg-white p-4 shadow">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-8 rounded-lg px-2 py-1">
          {tabs.map((tab) => (
            <Button
              key={tab}
              isActive={activeTab === tab}
              onClick={() => handleParams(tab)}
            >
              {tab}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExport}
            className="rounded-md bg-black px-3 py-2 text-sm text-white"
          >
            Export
          </button>
        </div>
      </div>

      <ReportTables />
    </div>
  );
}

export default ReportDetail;
