import TableRow from "../../ui/TableRow";
import UserSkeletonRow from "./UserSkeletonRow";

function UserTable({ users, isLoading }) {
  // console.log(users);
  return (
    <div className="bg-card text-card-foreground overflow-hidden rounded-xl border p-0 shadow">
      <div className="relative w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-600">
              <th className="px-3 py-2 text-left font-medium">Name</th>
              <th className="px-3 py-2 text-left font-medium">Email</th>
              <th className="px-3 py-2 text-left font-medium">Role</th>
              <th className="px-3 py-2 text-left font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {isLoading ? (
              <UserSkeletonRow />
            ) : (
              users?.map((user) => (
                <TableRow item={user} type="user" key={user.userId} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserTable;
