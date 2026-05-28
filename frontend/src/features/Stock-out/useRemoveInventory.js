import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { removeStock } from "../../service/stockOut/removeStock";

export function useRemoveInventory() {
  const queryClient = useQueryClient();

  const { mutate: removeInv, isPending } = useMutation({
    mutationFn: ({ id, newQty, previous_qty, qty_removed, reason, userId }) =>
      removeStock({ id, newQty, previous_qty, qty_removed, reason, userId }),

    onSuccess: () => {
      toast.success("Quantity updated successfully");
      queryClient.invalidateQueries({ queryKey: ["stockout"] });
      queryClient.invalidateQueries({ queryKey: ["transaction"] });
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error("Failed to update quantity. Please try again.");
    },
  });

  return { removeInv, isPending };
}
