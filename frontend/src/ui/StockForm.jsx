import { useState } from "react";
import { useUpdateQty } from "../features/Stock-in/useUpdateQty";
import { useRemoveInventory } from "../features/Stock-out/useRemoveInventory";
import { BookSearchInput } from "./BookSearchInput";
import Select from "./Select";
import toast from "react-hot-toast";
import { useCurrentUser } from "../features/User/useCurrentUser";

const reasonCatagory = [
  { value: "sale" },
  { value: "damaged" },
  { value: "lost" },
];

function StockForm({ heading, desc, books = [], type = "stock-in" }) {
  const { user } = useCurrentUser();
  const { updateQuantity, isPending } = useUpdateQty();
  const [selectedBook, setSelectedBook] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState("sale");
  const { removeInv } = useRemoveInventory();

  function handleSubmit(e) {
    e.preventDefault();
    if (!selectedBook || !quantity) return;
    if (type == "stock-out") {
      const currentQty = Number(selectedBook.qty);
      const removedQty = Number(quantity);

      if (removedQty >= currentQty) {
        toast.error("Not enough stock available");
        return;
      }
      removeInv(
        {
          id: selectedBook.id,
          newQty: currentQty - removedQty,
          previous_qty: currentQty,
          qty_removed: removedQty,
          reason,
          userId: user?.id,
        },
        {
          onSettled: () => {
            setSelectedBook(() => null);
            setQuantity("");
            setReason("");
          },
        },
      );
    } else {
      updateQuantity(
        {
          id: selectedBook.id,
          newQty: Number(selectedBook.qty) + Number(quantity),
          previous_qty: Number(selectedBook.qty),
          qty_added: Number(quantity),
          userId: user?.id,
        },
        {
          onSettled: () => {
            setSelectedBook(() => null);
            setQuantity("");
            setReason("");
          },
        },
      );
    }
  }

  return (
    <div className="bg-card rounded-xl border p-6 shadow">
      <h3 className="mb-1 text-xl font-semibold">{heading}</h3>
      <p className="text-muted-foreground mb-5 text-sm">{desc}</p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium">Search book</label>
          <BookSearchInput books={books} onSelect={setSelectedBook} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Quantity</label>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(+e.target.value)}
            placeholder="0"
            className="focus:ring-ring flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm outline-none transition focus:ring-2"
          />
        </div>
        {type == "stock-out" && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Reason</label>
            <Select
              categories={reasonCatagory}
              onSelect={setReason}
              stockOut={true}
            />
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium">Note (optional)</label>
          <textarea
            placeholder="Add a note..."
            rows={3}
            className="focus:ring-ring flex w-full resize-none rounded-md border bg-transparent px-3 py-2 text-sm shadow-sm outline-none transition focus:ring-2"
          />
        </div>

        <button
          type="submit"
          className="text-primary-foreground flex h-9 w-full items-center justify-center rounded-md bg-gray-500 px-4 text-sm font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Adding..." : heading}
        </button>
      </form>
    </div>
  );
}

export default StockForm;
