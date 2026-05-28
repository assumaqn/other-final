import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateQty } from "../../service/stockIn/updateQty";
// import { updateQty } from "../../service/apiAuth";
import toast from "react-hot-toast";

export function useUpdateQty() {
  const queryClient = useQueryClient();

  const { mutate: updateQuantity, isPending } = useMutation({
    mutationFn: ({ id, newQty, previous_qty, qty_added, userId }) =>
      updateQty({ id, newQty, previous_qty, qty_added, userId }),

    onSuccess: () => {
      toast.success("Quantity updated successfully");

      queryClient.invalidateQueries({
        queryKey: ["stockIn"],
      });

      queryClient.invalidateQueries({
        queryKey: ["transaction"],
      });

      queryClient.invalidateQueries({
        queryKey: ["books"],
      });
    },

    onError: (error) => {
      console.error(error);
      toast.error("Failed to update quantity. Please try again.");
    },
  });

  return { updateQuantity, isPending };
}
