const API_URL = "http://localhost:5000/api/categories";

export async function addCategoryAPI(name) {
  const token = localStorage.getItem("token");

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name }),
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.message);

  return data.data;
}
