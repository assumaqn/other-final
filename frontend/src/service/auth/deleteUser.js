export async function deleteUser(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(`http://localhost:5000/api/auth/users/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) throw new Error(data.message || "Failed to delete user");

  return data;
}
