export async function getTransaction() {
  const response = await fetch("http://localhost:5000/api/transactions");

  const { data } = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "there was an error on getting transaction",
    );
  }

  return data;
}
