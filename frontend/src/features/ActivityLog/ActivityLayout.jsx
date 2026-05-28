import { useSearchParams } from "react-router-dom";
import { PER_PAGE } from "../../utility/constant";
import { useBooks } from "../Admin-booking/useBooks";
import { useTransaction } from "../Admin-booking/useTransaction";
import Pagination from "../../ui/Pagination";
import ActivityList from "../../ui/ActivityList";

function ActivityLayout() {
  const [searchParams] = useSearchParams();
  const { data: BookTransaction } = useTransaction();
  const { data: BookAdded } = useBooks();

  const Activity = [...(BookTransaction ?? []), ...(BookAdded ?? [])];
  console.log(Activity);
  const currentPage = Number(searchParams.get("page")) || 1;
  const start = (currentPage - 1) * PER_PAGE;
  const end = start + PER_PAGE;

  const paginatedValue = Activity.slice(start, end);

  return (
    <div className="bg-card text-card-foreground rounded-xl border p-5 shadow">
      <h3 className="mb-4 text-xl">Recent Activity</h3>

      <ActivityList data={paginatedValue} />

      <Pagination
        totalItems={Activity.length}
        perPage={PER_PAGE}
        param="page"
      />
    </div>
  );
}

export default ActivityLayout;
