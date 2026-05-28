import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteBook } from "../../service/books/deleteBook";
import toast from "react-hot-toast";

export function useDeleteBook() {
  const queryClient = useQueryClient();

  const { mutate: bookDelete, isPending } = useMutation({
    mutationFn: (id) => deleteBook(id),

    onSuccess: () => {
      toast.success("Book deleted successfully");

      queryClient.invalidateQueries({
        queryKey: ["books"],
      });
    },

    onError: (error) => {
      console.error(error);

      toast.error("Failed to delete book");
    },
  });

  return { bookDelete, isPending };
}
