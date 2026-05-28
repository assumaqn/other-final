// import { supabase } from "../supabase";
// export let currUserId = null;
// export async function getUser() {
//   const {
//     data: { session },
//   } = await supabase.auth.getSession();

//   if (!session) return null;

//   const {
//     data: { user },
//     error,
//   } = await supabase.auth.getUser();

//   if (error) throw new Error("Error getting user");

//   const { data: profile, error: profileError } = await supabase
//     .from("user")
//     .select("*")
//     .eq("userId", user.id)
//     .single();
//   currUserId = user.id;
//   if (profileError) throw new Error("Error getting profile");

//   return { user, profile };
// }

export async function getUser() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  const response = await fetch("http://localhost:5000/api/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    localStorage.removeItem("token");
    return null;
  }

  const data = await response.json();


  return {
    user: {
      id: data.user.id,
      email: data.user.email,
      role: "authenticated",
      user_metadata: {
        fullName: data.user.name,
        email: data.user.email,
        avatar: data.user.avatar,
        role: data.user.role,
      },
    },
    profile: {
      role: data.user.role, 
      name: data.user.name,
      email: data.user.email,
      avatar: data.user.avatar,
      is_new_user: data.user.is_new_user,
    },
  };
}
