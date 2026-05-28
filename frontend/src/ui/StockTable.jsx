import { useSearchParams } from "react-router-dom";
import { useStockIn } from "../features/Stock-in/useStockIn";
import { useStockOut } from "../features/Stock-out/useStockOut";
import Pagination from "./Pagination";
import TableRow from "./TableRow";
import { PER_PAGE } from "../utility/constant";
import SkeletonLoading from "./SkeletonLoading";
const cols = ["Book", "Qty", "By", "Date"];

function StockTable({ heading, type }) {
  const [searchParams] = useSearchParams();

  const { data: stockinBooks, isLoading } = useStockIn();
  const { data: stockOutBooks, isLoading: isRemoving } = useStockOut();
  const Inventory = (type === "stock-in" ? stockinBooks : stockOutBooks) ?? [];

  const currentPage = Number(searchParams.get("page")) || 1;
  const start = (currentPage - 1) * PER_PAGE;
  const end = start + PER_PAGE;
  const paginatedValue = Inventory?.slice(start, end);

  return (
    <div className="bg-card text-card-foreground flex flex-col rounded-xl border shadow">
      {/* Header */}
      <div className="border-b p-5">
        <h3 className="text-xl">{heading}</h3>
        <p className="mt-1 text-xs">Most recent movements</p>
      </div>

      {/* Table */}
      <div className="overflow-hidden">
        <table className="w-full caption-bottom text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-600">
              {cols.map((col) => (
                <th className="px-3 py-2 text-left font-medium" key={col}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {isLoading || isRemoving ? (
              <SkeletonLoading />
            ) : (
              paginatedValue?.map((book) => (
                <TableRow item={book} type={type} key={book.id} />
              ))
            )}
          </tbody>
        </table>
      </div>

      {Inventory.length > PER_PAGE && (
        <div className="mt-auto border-t">
          <Pagination
            totalItems={Inventory.length}
            perPage={PER_PAGE}
            param="page"
          />
        </div>
      )}
    </div>
  );
}
export default StockTable;
