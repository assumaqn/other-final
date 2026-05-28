import { useSearchParams } from "react-router-dom";

const ITEMS_PER_PAGE = 7;

function Pagination({
  totalItems = 0,
  perPage = ITEMS_PER_PAGE,
  param = "page",
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const totalPages = Math.ceil(totalItems / perPage) || 1;

  const currentPage = Number(searchParams.get(param)) || 1;

  const firstItem = (currentPage - 1) * perPage + 1;
  const lastItem = Math.min(currentPage * perPage, totalItems);

  function goTo(page) {
    searchParams.set(param, page);
    setSearchParams(searchParams);
  }

  return (
    <div className="bg-muted/20 flex items-center justify-between border-t px-3 py-3 text-xs">
      <span>
        {totalItems === 0
          ? "No items"
          : `Showing ${firstItem}–${lastItem} of ${totalItems}`}
      </span>

      <div className="flex items-center gap-2">
        <button
          className="rounded border px-2 py-1 disabled:cursor-not-allowed disabled:opacity-40"
          onClick={() => goTo(currentPage - 1)}
          disabled={currentPage === 1}
        >
          prev
        </button>

        <span>
          {currentPage}/{totalPages}
        </span>

        <button
          className="rounded border px-2 py-1 disabled:cursor-not-allowed disabled:opacity-40"
          onClick={() => goTo(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          next
        </button>
      </div>
    </div>
  );
}

export default Pagination;
