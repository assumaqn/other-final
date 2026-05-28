import { formatDistanceToNow } from "date-fns";

function ActivityList({ data = [], limit }) {
  const visibleData = limit ? data.slice(0, limit) : data;

  return (
    <ul className="space-y-3">
      {visibleData.map((item) => {
        const userName = item?.action_by?.name;

        const created_time = item?.date_added || item?.created_at;

        const bookName = item?.book_id?.book_name || item?.book_name;

        const actionText =
          item?.type === "stock-In"
            ? "updated Qty for"
            : item?.type === "stock-Out"
              ? "removed stock from"
              : "added a new book";

        return (
          <li
            key={item.id}
            className="flex items-start justify-between gap-3 border-b py-2 text-sm"
          >
            <div className="min-w-0">
              <p className="leading-relaxed">
                <span className="font-medium">{userName}</span>{" "}
                <span className="text-muted-foreground">{actionText}</span>{" "}
                <span className="italic">"{bookName}"</span>
              </p>
            </div>

            <p className="text-muted-foreground ml-4 shrink-0 text-xs">
              {created_time
                ? formatDistanceToNow(new Date(created_time), {
                    addSuffix: true,
                  })
                : "time unavailable"}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

export default ActivityList;
