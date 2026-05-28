import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function SkeletonLoading() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, index) => (
        <tr key={index} className="border-b border-gray-100">
          {/* Book */}
          <td className="px-6 py-[17px]">
            <Skeleton height={17} width={index % 2 === 0 ? 100 : 130} />
          </td>

          {/* Type - pill */}
          <td className="px-6 py-[17px]">
            <Skeleton height={25} width={68} borderRadius={9999} />
          </td>

          {/* Qty */}
          <td className="px-6 py-[17px]">
            <Skeleton height={17} width={24} />
          </td>

          {/* By */}
          <td className="px-6 py-[17px]">
            <Skeleton height={17} width={100} />
          </td>

          {/* Date */}
          <td className="px-6 py-[17px]">
            <Skeleton height={17} width={88} />
          </td>
        </tr>
      ))}
    </>
  );
}

export default SkeletonLoading;
