export async function getUsers() {
  const token = localStorage.getItem("token");
  const response = await fetch("http://localhost:5000/api/auth/users", {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);

  return data.data.map((user) => ({
    ...user,
    id: user._id || user.id,
  }));
}
