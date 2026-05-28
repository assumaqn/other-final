function NotFound({ message = "No books found" }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <h2 className="text-xl font-semibold text-gray-700">{message}</h2>

      <p className="mt-2 text-sm text-gray-500">Try another search.</p>
    </div>
  );
}

export default NotFound;
