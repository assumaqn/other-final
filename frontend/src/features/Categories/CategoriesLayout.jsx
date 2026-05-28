import { useState } from "react";
import { motion } from "framer-motion";
import { FaPlus } from "react-icons/fa";

import Button from "../../ui/Button";
import CategoryModal from "../../ui/CategoryModal";
import CategoryCard from "./CategoryCard";

import { useCategories } from "../Categories/useCategories";
import { useDeleteCategory } from "../Categories/useDeleteCategory";

function CategoriesLayout() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { categories, isLoading } = useCategories();
  const { deleteCategory } = useDeleteCategory();

  function handleDeleteCategory(id) {
    deleteCategory(id);
    console.log("was clicked");
  }
  if (isLoading) return <p>Loading...</p>;

  return (
    <motion.div
      className="space-y-6 p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="flex justify-end">
        <Button onClick={() => setIsModalOpen(true)}>
          <FaPlus size={12} />
          Add Category
        </Button>

        {isModalOpen && <CategoryModal onSetModal={setIsModalOpen} />}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {categories?.map((category) => (
          <CategoryCard
            key={category.id}
            data={category}
            onClick={handleDeleteCategory}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default CategoriesLayout;
