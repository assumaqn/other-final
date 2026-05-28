import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../../service/auth/getUsers";
// import { getUsers } from "../../service/apiAuth";

export function useGetUser() {
  const { data: user, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  return { user, isLoading };
}
