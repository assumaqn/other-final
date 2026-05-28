export async function getStockOut() {
  const response = await fetch("http://localhost:5000/api/stockout");

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch stock out data");
  }

  return data.data;
}
