import { useSearchParams } from "react-router-dom";
import { useBooks } from "../features/Admin-booking/useBooks";
import Pagination from "./Pagination";
import TableRow from "./TableRow";
import NotFound from "./NotFound";
import { PER_PAGE } from "../utility/constant";
import SkeletonLoading from "./SkeletonLoading";
import { useSearchBook } from "../features/Admin-booking/useSearchBook";
const columns = ["Book", "Category", "Qty", "Price", "Date Added", "Actions"];

function BookTable() {
  const { data: Books, isLoading } = useBooks();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const categorySearch = searchParams.get("category") ?? "";
  const { data: SearchResult } = useSearchBook(search, categorySearch);
  const currentPage = Number(searchParams.get("page")) || 1;

  // 1. Filter FIRST, before pagination
  let filteredBooks = Books ?? [];
  if (search) {
    filteredBooks = SearchResult ?? [];
  } else if (categorySearch == "All") {
    filteredBooks = "All";
  } else if (categorySearch) {
    filteredBooks = filteredBooks.filter(
      (book) => book.categories?.name === categorySearch,
    );
  }

  // 2. Paginate the filtered results
  const start = (currentPage - 1) * PER_PAGE;
  const end = start + PER_PAGE;
  const activeData = filteredBooks.slice(start, end);
  const totalItems = filteredBooks.length;

  return (
    <div className="bg-card flex flex-col rounded-xl border text-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b">
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-3 py-2 text-left font-medium text-gray-800"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <SkeletonLoading />
            ) : activeData?.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <NotFound
                    message={
                      search
                        ? `No results for "${search}"`
                        : `No books in "${categorySearch}"`
                    }
                    description={
                      search
                        ? "Try a different keyword or clear your search."
                        : "This category has no books yet."
                    }
                  />
                </td>
              </tr>
            ) : (
              <>
                {activeData?.map((book, i) => (
                  <TableRow book={book} i={i} type="book" key={book.id} />
                ))}
                {Array.from({
                  length: Math.max(0, PER_PAGE - (activeData?.length ?? 0)),
                }).map((_, i) => (
                  <tr key={`empty-${i}`} className="border-b">
                    <td colSpan={columns.length} className="py-[27px]" />
                  </tr>
                ))}
              </>
            )}
          </tbody>
        </table>
      </div>

      {totalItems > PER_PAGE && (
        <div className="mt-auto border-t">
          <Pagination totalItems={totalItems} perPage={PER_PAGE} param="page" />
        </div>
      )}
    </div>
  );
}
export default BookTable;
