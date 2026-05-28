export async function logOut(message) {
  localStorage.removeItem("token");

  return message || "Logged out successfully";
}
