import { motion } from "framer-motion";
import BookTable from "../../ui/BookTable";
import BookingHeader from "./BookingHeader";
function BookingLayout() {
  return (
    <motion.div
      className="space-y-6 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <BookingHeader />

      <BookTable />
    </motion.div>
  );
}

export default BookingLayout;
