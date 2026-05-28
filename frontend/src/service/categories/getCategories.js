const API_URL = "http://localhost:5000/api/categories";

export async function getCategoriesAPI() {
  const token = localStorage.getItem("token");

  const res = await fetch(API_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.message);

  return data.data;
}
