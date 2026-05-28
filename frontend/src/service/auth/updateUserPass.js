// import { supabase } from "../supabase";
// import { uploadFile } from "./uploadFile";

// export async function updateUserPass({ password, id, avatar }) {
//   if (password) {
//     const { error: authError } = await supabase.auth.updateUser({ password });
//     if (authError) throw authError;
//   }

//   if (avatar) {
//     const avatarUrl = await uploadFile(avatar);
//     const { data, error } = await supabase
//       .from("user")
//       .update({ avatar: avatarUrl, is_new_user: false })
//       .eq("id", id)
//       .select();

//     const { error: metaError } = await supabase.auth.updateUser({
//       data: { avatar: avatarUrl },
//     });

//     if (error || metaError) throw error;
//     return data;
//   }

//   const { data, error } = await supabase
//     .from("user")
//     .update({ is_new_user: false })
//     .eq("id", id)
//     .select();

//   if (error) throw error;
//   return data;
// }

export async function updateUserPass({ password, id, avatar }) {
  const token = localStorage.getItem("token");

  const formData = new FormData();

  if (password) {
    formData.append("password", password);
  }

  formData.append("is_new_user", false);

  if (avatar) {
    formData.append("avatar", avatar);
  }

  const response = await fetch(`http://localhost:5000/api/auth/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data.data;
}
