import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { logOut } from "../../service/auth/logOut";
// import { logOut } from "../../service/apiAuth";
import { useNavigate } from "react-router-dom";

export function useLogOut() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: signOut, isPending } = useMutation({
    mutationFn: logOut,

    onSuccess: (_, variables) => {
      queryClient.clear();
      navigate("/", { replace: true });

      if (variables?.showToast) {
        toast.success("Logged out successfully");
      }
    },

    onError: () => {
      toast.error("There was an error logging out the user");
    },
  });

  return { signOut, isPending };
}
