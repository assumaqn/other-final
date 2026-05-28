// import { supabase } from "../supabase";
// import { currUserId } from "../auth/getUser";
// ////Updating Qty(inBook,and stock in)
// export async function updateQty({ id, newQty, previous_qty, qty_added }) {
//   const { data, error } = await supabase
//     .from("Books")
//     .update({ qty: newQty })
//     .eq("id", id)
//     .select();
//   await supabase.from("Transactions").insert({
//     book_id: id,
//     type: "stock-in",
//     qty: qty_added,
//     action_by: currUserId,
//     created_at: new Date(),
//   });
//   if (error) {
//     console.error(error);
//     throw new Error("Failed to update book quantity");
//   }

//   const { error: stockError } = await supabase.from("stockIn").insert([
//     {
//       book_id: id,
//       user_id: currUserId,
//       qty_added,
//       previous_qty,
//       new_qty: newQty,
//     },
//   ]);

//   if (stockError) {
//     console.error(stockError);
//     throw new Error("Failed to insert stock log");
//   }

//   return data;
// }

export async function updateQty({
  id,
  newQty,
  previous_qty,
  qty_added,
  userId,
}) {
  const response = await fetch(
    `http://localhost:5000/api/stockin/update-qty/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        newQty,
        previous_qty,
        qty_added,
        userId,
      }),
    },
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update book quantity");
  }

  return data.data;
}
