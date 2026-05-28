import { motion } from "framer-motion";
import StockForm from "../../ui/StockForm";
import StockTable from "../../ui/StockTable";
import { useBooks } from "../Admin-booking/useBooks";

function StockInLayout() {
  const { data: books } = useBooks();
  return (
    <motion.div
      className="grid grid-cols-2 gap-6 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <StockForm
        desc="Record incoming inventory"
        heading="Add Stock"
        books={books}
      />
      <StockTable heading="Recent Stock In" type="stock-in" />
    </motion.div>
  );
}

export default StockInLayout;
