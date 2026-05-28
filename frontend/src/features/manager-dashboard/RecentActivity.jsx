import { useBooks } from "../Admin-booking/useBooks";
import { useTransaction } from "../Admin-booking/useTransaction";
// import ActivityList from "../ActivityList";
import ActivityList from "../../ui/ActivityList";

function RecentActivity() {
  const { data: BookTransaction } = useTransaction();
  const { data: BookAdded } = useBooks();

  const Activity = [...(BookTransaction ?? []), ...(BookAdded ?? [])];

  return (
    <div className="bg-card text-card-foreground rounded-xl border p-5 shadow">
      <h3 className="mb-4 text-xl">Recent Activity</h3>

      <ActivityList data={Activity} limit={4} />
    </div>
  );
}

export default RecentActivity;
