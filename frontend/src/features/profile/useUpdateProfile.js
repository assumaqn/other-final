import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserPass } from "../../service/auth/updateUserPass";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const location = useLocation();
  const activeRole = location?.pathname.split("/").at(1);
  const navigate = useNavigate();
  const { mutate: update, isPending } = useMutation({
    mutationFn: ({ password, id, avatar }) =>
      updateUserPass({ password, avatar, id }),
    onSuccess: () => {
      toast.success("user update the profile");
      navigate(`/${activeRole}/dashboard`);
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  return { update, isPending };
}
