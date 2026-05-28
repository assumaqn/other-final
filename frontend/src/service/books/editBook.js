export async function editBook({ id, bookname, image }) {
  const formData = new FormData();

  formData.append("bookname", bookname);

  if (image) {
    formData.append("image", image);
  }

  const response = await fetch(`http://localhost:5000/api/books/${id}`, {
    method: "PUT",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update book");
  }

  return data.data;
}
