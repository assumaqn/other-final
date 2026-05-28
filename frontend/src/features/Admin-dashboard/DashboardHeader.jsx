import { AiOutlineTransaction } from "react-icons/ai";
import { BiCategory } from "react-icons/bi";
import { IoMdBook } from "react-icons/io";
import StatCard from "../../ui/StatCard";
import { useTransaction } from "../Admin-booking/useTransaction";
import { useBooks } from "../Admin-booking/useBooks";

function DashboardHeader() {
  const { data, isLoading } = useTransaction();
  const { data: book, isLoading: isBookLoading } = useBooks();

  const stats = [
    {
      title: "Total Books",
      icon: <IoMdBook />,
      number: isBookLoading ? "Loading..." : book?.length,
    },
    {
      title: "Total Categories",
      icon: <BiCategory />,
      number: 5,
    },
    {
      title: "Total Transactions",
      icon: <AiOutlineTransaction />,
      number: isLoading ? "Loading..." : data?.length,
    },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <StatCard stat={stat} />
      ))}
    </div>
  );
}

export default DashboardHeader;
