import { createClient } from "@supabase/supabase-js";
export const SUPABASE_URL = "https://izmpkzwnikmrrqyppiww.supabase.co";
const SUPABASE_key = "sb_publishable_Z2Jjh3OJq-tmf7iy3qVFSw_bLWd0hr1";

export const supabase = createClient(SUPABASE_URL, SUPABASE_key);
