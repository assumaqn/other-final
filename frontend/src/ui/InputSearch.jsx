function InputSearch({ onChange }) {
  return (
    <input
      type="search"
      placeholder="Search by title or ISBN"
      className="flex h-9 w-full rounded-md border bg-transparent py-1 pl-9 pr-3 text-sm shadow-sm"
      onChange={(e) => onChange(e)}
    />
  );
}

export default InputSearch;
