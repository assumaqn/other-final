import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUser } from "../../service/auth/deleteUser";
import toast from "react-hot-toast";

export function useDeleteUser() {
  const queryClient = useQueryClient();
  const { mutate: removeUser, isPending } = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      toast.success("User was successfuly deleted");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: () => {
      toast.error("there wan an error on deleting the uses please try again");
    },
  });
  return { removeUser, isPending };
}
