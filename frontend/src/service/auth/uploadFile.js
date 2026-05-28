// import { supabase } from "../supabase";

// ////Uplaod Profile
// export async function uploadFile(file) {
//   const fileName = `${Date.now()}-${file.name}`;
//   const filePath = `avatars/${fileName}`;

//   const { error } = await supabase.storage
//     .from("Profile")
//     .upload(filePath, file);

//   if (error) throw new Error(error.message);

//   const { data } = supabase.storage.from("Profile").getPublicUrl(filePath);

//   return data.publicUrl;
// }
