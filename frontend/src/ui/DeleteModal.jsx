import { BsTrash2 } from "react-icons/bs";

import { AnimatePresence, motion } from "framer-motion";
import { useClickOutside } from "../hooks/useOutsideClick";

function DeleteModal({ bookName, onCancel, onConfirm, isPending, id }) {
  const { ref } = useClickOutside(() => onCancel(false));

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <motion.div
          ref={ref}
          className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
              <BsTrash2 className="h-5 w-5 text-red-600" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Delete Book
              </h2>

              <p className="text-sm text-gray-500">
                This action cannot be undone
              </p>
            </div>
          </div>

          <div className="mb-6 rounded-md bg-gray-50 p-3 text-sm text-gray-600">
            Are you sure you want to delete{" "}
            <span className="font-medium text-gray-900">"{bookName}"</span>?
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onCancel}
              disabled={isPending}
              className="inline-flex h-9 items-center justify-center rounded-md border border-gray-300 bg-white px-4 text-sm transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => onConfirm(id)}
              disabled={isPending}
              className="inline-flex h-9 items-center justify-center rounded-md bg-red-600 px-4 text-sm text-white transition hover:bg-red-700 disabled:opacity-70"
            >
              <BsTrash2 className="mr-2 h-4 w-4" />

              {isPending ? "Deleting..." : "Delete"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default DeleteModal;
