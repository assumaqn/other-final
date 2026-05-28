import DashBoardBody from "./DashBoardBody";
import DashboardHeader from "./DashboardHeader";
import { motion } from "framer-motion";
function DashBoardLayout() {
  return (
    <motion.div
      className="space-y-6 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <DashboardHeader />
      <DashBoardBody />
    </motion.div>
  );
}

export default DashBoardLayout;
