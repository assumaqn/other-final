import { IoMdBook } from "react-icons/io";
import StatCard from "../../ui/StatCard";
import { GrAlert } from "react-icons/gr";
import { BiCategory } from "react-icons/bi";
import { useBooks } from "../Admin-booking/useBooks";
import { useCategories } from "../Categories/useCategories";

function ManagerStat() {
  const { data } = useBooks();
  const { categories } = useCategories();
  const toatlBook = data?.length;
  const lowStock = data?.filter((book) => book.qty <= 5)?.length;
  const stats = [
    {
      title: "Total Books",
      icon: <IoMdBook />,
      number: toatlBook,
    },
    {
      title: "Total Categories",
      icon: <BiCategory />,
      number: categories?.length,
    },
    {
      title: "Low Stock Books",
      icon: <GrAlert />,
      number: lowStock,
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

export default ManagerStat;
