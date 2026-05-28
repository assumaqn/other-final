import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useBook } from "../features/Admin-booking/useBook";
import { useAddBook } from "../features/Admin-booking/useAddBook";
import { useEditBook } from "../features/Admin-booking/useEditBook";
import { useClickOutside } from "../hooks/useOutsideClick";
import { useCategories } from "../features/Categories/useCategories";

function Modal({ onSetModal, editId }) {
  const isEditMode = Boolean(editId);
  const { data: book, isLoading } = useBook(editId);
  const { addBook, isPending: isAdding } = useAddBook(onSetModal);
  const { updateBook, isPending: isUpdating } = useEditBook(onSetModal);
  const { ref } = useClickOutside(() => onSetModal(false));
  const { categories } = useCategories();

  const isPending = isAdding || isUpdating;

  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: {
      bookname: book?.book_name ?? "",
      isbn: book?.isbn ?? "",
      qty: book?.qty ?? "",
      price: book?.price ?? "",
      catagory: book?.categories?.name ?? "Fiction",
    },
  });
  const { errors } = formState;
  useEffect(() => {
    if (book) {
      reset({
        bookname: book.book_name ?? "",
        isbn: book.isbn ?? "",
        qty: book.qty ?? "",
        price: book.price ?? "",
        catagory: book.categories?.name ?? "Fiction",
      });
    }
  }, [book, reset]);

  if (isEditMode && isLoading) return null;

  function onSubmit(data) {
    if (isEditMode) {
      updateBook({
        id: editId,
        bookname: data.bookname,
        image: data.image?.[0] ?? null,
      });
    } else {
      addBook({
        bookname: data.bookname,
        isbn: data.isbn,
        qty: data.qty,
        price: data.price,
        image: data.image,
        catagory: data.catagory,
      });
    }
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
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
          <div className="mb-4 flex flex-col space-y-1.5">
            <h2 className="font-serif text-2xl font-semibold tracking-tight">
              {isEditMode ? "Edit Book" : "Add New Book"}
            </h2>
            <p className="text-muted-foreground text-sm">
              {isEditMode
                ? "Only book name and image can be updated"
                : "Fill in the book details below"}
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Book name
              </label>
              <div className="flex-col items-center justify-center gap-2">
                <input
                  name="bookname"
                  className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  {...register("bookname", {
                    required: "Book name is required",
                  })}
                />
                <p className="text-xs text-red-600">{errors.qty?.message}</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">ISBN</label>
              <div className="flex-col items-center justify-center gap-2">
                <input
                  disabled={isEditMode}
                  name="isbn"
                  className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
                  {...register("isbn", {
                    required: "This field is requeired",
                  })}
                />
                <p className="text-xs text-red-600">{errors.qty?.message}</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Category
              </label>
              <select
                disabled={isEditMode}
                name="catagory"
                className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
                {...register("catagory", {
                  required: "This field is required",
                })}
              >
                <option value="">Select a category</option>
                {categories?.map((el) => (
                  <option key={el._id} value={el.name}>
                    {el.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Quantity
                </label>
                <div className="flex-col items-center justify-center gap-2">
                  <input
                    type="number"
                    name="qty"
                    disabled={isEditMode}
                    className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
                    {...register("qty", {
                      required: "This field is requeired",
                    })}
                  />
                  <p className="text-xs text-red-600">{errors.qty?.message}</p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Price
                </label>
                <div className="flex-col items-center justify-center gap-2">
                  <input
                    type="number"
                    name="price"
                    disabled={isEditMode}
                    className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
                    {...register("price")}
                  />
                  <p className="text-xs text-red-600">{errors.qty?.message}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                {isEditMode
                  ? "Image (optional, replaces current)"
                  : "Image (optional)"}
              </label>
              <div className="flex-col items-center justify-center gap-2">
                <input
                  type="file"
                  name="image"
                  {...register("image")}
                  className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <p className="text-xs text-red-600">{errors.qty?.message}</p>
              </div>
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
                type="submit"
                disabled={isPending}
                className="inline-flex h-9 items-center justify-center rounded-md bg-blue-600 px-4 text-sm text-white transition hover:bg-blue-700 disabled:opacity-70"
              >
                {isPending
                  ? isEditMode
                    ? "Saving..."
                    : "Adding..."
                  : isEditMode
                    ? "Save changes"
                    : "Add book"}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default Modal;

/*
  <select
                disabled={isEditMode}
                name="catagory"
                className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
                {...register("catagory", {
                  required: "This field is requeired",
                })}
              >
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Biography">Biography</option>
              </select>
              */
