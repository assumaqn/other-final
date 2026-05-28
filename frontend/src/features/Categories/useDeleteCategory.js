import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCategoryAPI } from "../../service/categories/deleteCategoryAPI";
import toast from "react-hot-toast";

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  const { mutate: deleteCategory, isPending } = useMutation({
    mutationFn: deleteCategoryAPI,

    onSuccess: () => {
      toast.success("Category deleted");

      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { deleteCategory, isPending };
}
