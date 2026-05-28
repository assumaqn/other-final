import { supabase } from "../supabase";

export async function uploadBookImg(file) {
  const fileName = `${Date.now()}-${file.name}`;
  const filePath = `${fileName}`;

  const { error } = await supabase.storage.from("Books").upload(filePath, file);

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from("Books").getPublicUrl(filePath);

  return data.publicUrl;
}
