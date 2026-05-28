import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function UserSkeletonRow({ rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, index) => (
        <tr key={index} className="border-b transition hover:bg-gray-50">
          {/* Name + Avatar */}
          <td className="flex items-center gap-2 px-3 py-3">
            <Skeleton circle height={32} width={32} />
            <Skeleton width={120} height={14} />
          </td>

          {/* Email */}
          <td className="px-3 py-3">
            <Skeleton width={180} height={14} />
          </td>

          {/* Role */}
          <td className="px-3 py-3">
            <Skeleton width={70} height={14} />
          </td>

          {/* Action */}
          <td className="px-3 py-3">
            <Skeleton width={24} height={24} />
          </td>
        </tr>
      ))}
    </>
  );
}

export default UserSkeletonRow;
