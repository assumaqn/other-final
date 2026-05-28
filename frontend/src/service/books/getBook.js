export async function getBook(id) {
  if (!id) return null;

  const response = await fetch(`http://localhost:5000/api/books/${id}`);
  const { data } = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || "Failed to get book");
  }

  return data;
}
