import { useState } from "react";
import { useAddCategory } from "../features/Categories/useAddCategory";

function CatagoryModal({ onSetModal }) {
  const [category, setCategory] = useState("");

  const { addCategory:createCategory, isPending } = useAddCategory();

  function handleAddCategory(e) {
    e.preventDefault();
    if (!category.trim()) return;
    createCategory(category, {
      onSuccess: () => {
        setCategory("");
        onSetModal(false);
      },
    });
    console.log(category);

  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-4 flex flex-col space-y-1.5">
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            New Category
          </h2>

          <p className="text-muted-foreground text-sm">
            Create a new book category.
          </p>
        </div>

        <form onSubmit={handleAddCategory} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Name
            </label>

            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Enter category name"
              className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              onClick={() => onSetModal(false)}
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-md border border-gray-300 bg-white px-4 text-sm transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              disabled={isPending}
              type="submit"
              className="inline-flex h-9 items-center justify-center rounded-md bg-blue-600 px-4 text-sm text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              {isPending ? "Adding..." : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CatagoryModal;