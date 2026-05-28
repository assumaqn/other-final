function BookdetailHeader({ book }) {
  return (
    <>
      <span className="inline-flex w-fit items-center rounded-full bg-violet-100 px-4 py-1 text-sm font-medium text-violet-700">
        {book?.category_id?.name}
      </span>

      <div>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          {book?.book_name}
        </h2>

        <div className="mt-3 flex items-center gap-3">
          <p className="text-sm text-gray-500">ISBN: {book?.isbn}</p>

          <span className="h-1 w-1 rounded-full bg-gray-300" />

          <div className="flex items-center gap-2 text-sm font-medium text-green-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            In Stock
          </div>
        </div>
      </div>
    </>
  );
}

export default BookdetailHeader;
