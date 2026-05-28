export async function removeStock({
  id,
  newQty,
  previous_qty,
  qty_removed,
  reason,
  userId,
}) {
  const response = await fetch(
    `http://localhost:5000/api/stockout/remove-stock/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        newQty,
        previous_qty,
        qty_removed,
        reason,
        userId,
      }),
    },
  );
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to remove stock");
  }

  return data.data;
}
