import { useQuery } from "@tanstack/react-query";
import { getUser } from "../../service/auth/getUser";

// export function useUser() {
//   const { isLoading, data } = useQuery({
//     queryKey: ["user"],
//     queryFn: getUser,
//   });

//   const user = data?.user;

//   return {
//     isLoading,
//     email: user?.email,
//     user: data?.user,
//     profile: data?.profile,
//     isAuthenticated: user?.role,
//   };
// }
// export function useUser() {
//   const { isLoading, data } = useQuery({
//     queryKey: ["user"],
//     queryFn: getUser,
//   });

//   const user = data?.user;
//   const profile = data?.profile;

//   return {
//     isLoading,
//     email: user?.email,
//     user,
//     profile,
//     isAuthenticated: !!user, // ✅ boolean check
//   };
// }
// import { useQuery } from "@tanstack/react-query";
// import { getUser } from "../../service/auth/getUser";

export function useUser() {
  const { isLoading, data } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
    retry: false,
  });

  return {
    isLoading,
    user: data?.user,
    profile: data?.profile,
    email: data?.user?.email,
    isAuthenticated: !!data?.user, // ✅ true if logged in
  };
}
