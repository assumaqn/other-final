import { motion } from "framer-motion";
import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { useGetUser } from "./useGetUser";
import UserModal from "./UserModal";
import UserTable from "./UserTable";

function Userlayout() {
  const { user: users, isLoading } = useGetUser();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <motion.div
      className="space-y-6 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="flex justify-end">
        <button
          className="inline-flex h-9 items-center gap-2 justify-self-end rounded-md border px-4 py-2 text-sm font-medium"
          onClick={() => setIsModalOpen(true)}
        >
          <FaPlus size={12} />
          Add user
        </button>
        {isModalOpen && <UserModal onSetModal={setIsModalOpen} />}
      </div>

      <UserTable users={users} isLoading={isLoading} />
    </motion.div>
  );
}

export default Userlayout;
