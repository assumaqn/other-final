import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { AddNewBook } from "../../service/books/AddNewBook";

export function useAddBook(onSetModal) {
  const queryClient = useQueryClient();

  const { mutate: addBook, isPending } = useMutation({
    mutationFn: AddNewBook,

    onSuccess: () => {
      toast.success("Book added successfully!");
      queryClient.invalidateQueries({ queryKey: ["books"] });
      onSetModal(false);
    },

    onError: (error) => {
      toast.error(error.message || "Failed to add the book");
    },
  });

  return { addBook, isPending };
}
