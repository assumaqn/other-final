import { FaRegTrashAlt } from "react-icons/fa";

export default function CategoryCard({ data, onClick }) {
  return (
    <div className="bg-card text-card-foreground flex items-center justify-between rounded-xl border p-5 shadow">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-gray-200 p-4 text-2xl">
          {data.icon}
        </span>
        <div>
          <p className="text-lg leading-tight">{data.name}</p>
          <p className="text-muted-foreground text-xs">{data.value} books</p>
        </div>
      </div>
      <button
        className="inline-flex h-9 items-center gap-2 justify-self-end rounded-md border px-4 py-2 text-sm font-medium"
        onClick={() => onClick(data._id)}
      >
        <FaRegTrashAlt size={20} color="red" />
      </button>
    </div>
  );
}
