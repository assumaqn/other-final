import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCategoryAPI } from "../../service/categories/addCatagory";
import toast from "react-hot-toast";

export function useAddCategory() {
  const queryClient = useQueryClient();

  const { mutate: addCategory, isPending } = useMutation({
    mutationFn: addCategoryAPI,

    onSuccess: () => {
      toast.success("Category added");

      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { addCategory, isPending };
}
