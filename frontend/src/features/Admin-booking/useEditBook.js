import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editBook } from "../../service/books/editBook";
import toast from "react-hot-toast";

export function useEditBook(onSetModal) {
  const queryClient = useQueryClient();

  const { mutate: updateBook, isPending } = useMutation({
    mutationFn: editBook,
    onSuccess: (data) => {
      toast.success("Book updated successfully");

      queryClient.invalidateQueries({ queryKey: ["book", data.id] });

      queryClient.invalidateQueries({ queryKey: ["books"] });

      onSetModal(false);
    },
    onError: (err) => {
      toast.error("There was an error updating the book");
      console.error(err.message);
    },
  });

  return { updateBook, isPending };
}
