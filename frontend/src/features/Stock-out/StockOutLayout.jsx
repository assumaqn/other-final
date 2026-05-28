import StockForm from "../../ui/StockForm";
import StockTable from "../../ui/StockTable";
import { motion } from "framer-motion";
import { useBooks } from "../Admin-booking/useBooks";

function StockOutLayout() {
  const { data: books } = useBooks();
  return (
    <motion.div
      className="grid grid-cols-2 gap-6 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <StockForm
        desc="Search a book and record outgoing units."
        heading="Remove Stock"
        type="stock-out"
        books={books}
      />
      <StockTable type="stock-out" heading="Recent Stock Out" />
    </motion.div>
  );
}

export default StockOutLayout;
