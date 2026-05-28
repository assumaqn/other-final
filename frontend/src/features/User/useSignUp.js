import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signUpNewUser } from "../../service/auth/signUpNewUser";

import toast from "react-hot-toast";

export function useSignUp({ onSetModal }) {
  const queryClient = useQueryClient();

  const { mutate: signUp, isPending } = useMutation({
    mutationFn: ({ email, password, fullName, role, avatar }) =>
      signUpNewUser({ email, password, fullName, role, avatar }),

    onSuccess: () => {
      toast.success("User was Successfully created");
      queryClient.invalidateQueries({ queryKey: ["users"] });
      onSetModal(false);
    },
    onError: () => {
      toast.error("There was an error on creating the user please try again");
    },
  });

  return { signUp, isPending };
}
