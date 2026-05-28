export async function signUpNewUser({
  email,
  password,
  fullName,
  role,
  avatar,
}) {
  const formData = new FormData();
  formData.append("email", email);
  formData.append("password", password);
  formData.append("fullName", fullName);
  formData.append("role", role || "staff");

  if (avatar) {
    formData.append("avatar", avatar);
  }

  const response = await fetch("http://localhost:5000/api/auth/signup", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) throw new Error(data.message);

  localStorage.setItem("token", data.token);

  return data;
}
