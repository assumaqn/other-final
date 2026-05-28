import { supabase } from "../supabase";

export async function getLowBook() {
  const { data, error } = await supabase.from("Books").select("*").lt("qty", 5);

  if (error) throw new Error("There was an error on getting the low book");
  return data;
}
