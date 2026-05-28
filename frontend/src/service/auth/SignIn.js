// import { supabase } from "../supabase";

// export async function signIn({ email, password }) {
//   const { data, error } = await supabase.auth.signInWithPassword({
//     email,
//     password,
//   });

//   if (error) throw error;
//   console.log(data);
//   return data;
// }

export async function signIn({ email, password }) {
  const response = await fetch("http://localhost:5000/api/auth/signin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) throw new Error(data.message);

  localStorage.setItem("token", data.token);

  return data;
}
