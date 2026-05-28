import { CiWarning } from "react-icons/ci";
import { FaBox, FaDollarSign, FaStore } from "react-icons/fa";
import { useCurrency } from "../../hooks/useCurrency";
import { useBooks } from "../Admin-booking/useBooks";
import { useTransaction } from "../Admin-booking/useTransaction";

function ReportHeader() {
  const { data: books = [] } = useBooks();

  const { data: transactions = [] } = useTransaction();

  /// Total inventory value
  const totalValue = books?.reduce((acc, book) => {
    return acc + book.qty * book.price;
  }, 0);
  const lowStock = books?.filter((book) => book.qty <= 5)?.length;

  /// Transactions
  const stockIn = transactions?.filter((el) => el.type === "stock-In").length;

  const stockOut = transactions?.filter((el) => el.type === "stock-Out").length;

  const stats = [
    {
      title: "Books",
      icon: <FaBox />,
      number: books.length,
    },
    {
      title: "Inventory Value",
      icon: <FaDollarSign />,
      number: useCurrency(totalValue),
    },
    {
      title: "Stock Movement",
      icon: <FaStore />,
      number: (
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-medium text-green-600">In:</span>
            <span>{stockIn}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-medium text-red-600">Out:</span>
            <span>{stockOut}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Low Stock",
      icon: <CiWarning />,
      number:
        lowStock === 0 ? (
          <span className="text-sm text-green-600">All items healthy</span>
        ) : (
          /////this need att
          <span className="text-red-600">
            {lowStock ? lowStock + " items" : ""}
          </span>
        ),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          className="bg-card flex items-start gap-4 rounded-xl border p-5 shadow-sm"
          key={stat.title}
        >
          <div className="grid place-items-center rounded-full bg-slate-200 p-3 text-lg">
            {stat.icon}
          </div>

          <div className="min-w-0">
            <p className="text-sm uppercase tracking-wider text-gray-500">
              {stat.title}
            </p>

            <div className="mt-2 text-xl font-semibold">{stat.number}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ReportHeader;
