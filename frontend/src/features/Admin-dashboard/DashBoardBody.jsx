import TableHeader from "../../ui/TableHeader";
import TableRow from "../../ui/TableRow";
import Pagination from "../../ui/Pagination";
import BodyHeader from "./BodyHeader";
import { useTransaction } from "../Admin-booking/useTransaction";
import { useSearchParams } from "react-router-dom";
import { PER_PAGE } from "../../utility/constant";
import SkeletonLoading from "../../ui/SkeletonLoading";

const cols = ["Book", "Type", "Qty", "By", "Date"];

function DashBoardBody() {
  const [searchParams] = useSearchParams();
  const { data: BookTransaction, isLoading } = useTransaction();

  // --- Filter ---
  const filterquery = searchParams.get("type") || "all";
  let filteredValue = BookTransaction ?? [];
  if (filterquery === "stock-In") {
    filteredValue = filteredValue.filter((book) => book?.type === "stock-In");
  }
  if (filterquery === "stock-Out") {
    filteredValue = filteredValue.filter((book) => book?.type === "stock-Out");
  }

  // --- Pagination ---
  const currentPage = Number(searchParams.get("page")) || 1;
  const start = (currentPage - 1) * PER_PAGE;
  const end = start + PER_PAGE;
  const paginatedValue = filteredValue.slice(start, end);
  return (
    <div className="bg-card text-card-foreground rounded-xl border p-5 shadow">
      <BodyHeader />

      <div className="overflow-x-auto">
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-gray-600">
                {cols.map((col) => (
                  <TableHeader colName={col} key={col} />
                ))}
              </tr>
            </thead>

            <tbody className="[&_tr:last-child]:border-0">
              {isLoading ? (
                <SkeletonLoading />
              ) : (
                paginatedValue.map((book) => (
                  <TableRow item={book} key={book.id} />
                ))
              )}
            </tbody>
          </table>
        </div>

        {filteredValue.length > PER_PAGE && (
          <Pagination
            totalItems={filteredValue.length}
            perPage={PER_PAGE}
            param="page"
          />
        )}
      </div>
    </div>
  );
}

export default DashBoardBody;
