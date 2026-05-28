function Select({ categories, onSelect, stockOut }) {
  if (stockOut) {
    console.log(categories);
    return (
      <select
        onChange={(e) => onSelect(e.target.value)}
        className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        <option value="">Select a category</option>
        {categories?.map((el) => (
          <option value={el.value} key={el.value}>
            {el.value}
          </option>
        ))}
      </select>
    );
  }
  return (
    <select
      onChange={(e) => onSelect(e.target.value)}
      className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
    >
      <option value="">Select a category</option>
      {categories?.map((el) => (
        <option value={el.name} key={el._id}>
          {el.name}
        </option>
      ))}
    </select>
  );
}

export default Select;
