export async function deleteBook(id) {
  const response = await fetch(`http://localhost:5000/api/books/${id}`, {
    method: "DELETE",
  });

  console.log(id);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete book");
  }

  return data;
}
