import DashBoardChart from "./DashBoardChart";
import DashBoardHeader from "./DashBoardHeader";
import DashBoardmessage from "./DashBoardmessage";
import ManagerStat from "./ManagerStat";
import { motion } from "framer-motion";

function DashBoardLayout() {
  return (
    <motion.div
      className="space-y-6 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <DashBoardHeader />
      <ManagerStat />
      <DashBoardChart />
      <DashBoardmessage />
    </motion.div>
  );
}

export default DashBoardLayout;
