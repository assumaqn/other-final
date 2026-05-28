import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { signIn } from "../../service/auth/SignIn.js";

export function useLogin() {
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }) => signIn({ email, password }),

    onSuccess: (data) => {
      const user = data.user;

      if (user.role === "manager") {
        navigate("/manager/dashboard");
      }
      if (user.role === "manager" && user.is_new_user) {
        navigate("/manager/profile");
      }
      if (user.role === "staff") {
        navigate("/staff/dashboard");
      }
      if (user.role === "staff" && user.is_new_user) {
        navigate("/staff/profile");
      }
    },

    onError: () => {
      toast.error("Invalid credentials! Please try again");
    },
  });

  return { mutate, isPending };
}
