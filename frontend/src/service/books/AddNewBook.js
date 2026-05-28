export async function AddNewBook({
  bookname,
  isbn,
  qty,
  price,
  image,
  catagory,
}) {
  const token = localStorage.getItem("token");
  console.log(token);

  const formData = new FormData();
  formData.append("book_name", bookname);
  formData.append("isbn", isbn);
  formData.append("qty", qty);
  formData.append("price", price);
  formData.append("category", catagory); // just send the name, backend handles the rest
  if (image?.[0]) {
    formData.append("image", image[0]);
  }

  const response = await fetch("http://localhost:5000/api/books", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}
