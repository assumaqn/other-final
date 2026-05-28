export async function getBookByName(searchTerm) {
  const response = await fetch(
    `http://localhost:5000/api/books/search?search=${searchTerm}`,
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Search failed");
  }

  return data.data;
}
