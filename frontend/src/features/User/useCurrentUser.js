import { useQuery } from "@tanstack/react-query";
import { getUser } from "../../service/auth/getUser";
export function useCurrentUser() {
  const { data, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
  });

  const profile = data?.profile;
  const user = data?.user;

  // console.log(user);
  return { profile, user, isLoading };
}
