export async function getStockin() {
  const response = await fetch("http://localhost:5000/api/stockin");

  const { data } = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "There was an Error in getting the Stock in",
    );
  }

  return data;
}
