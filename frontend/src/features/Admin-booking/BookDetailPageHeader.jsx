import { useNavigate } from "react-router-dom";

function BookDetailPageHeader() {
  const navigate = useNavigate();

  return (
    <div className="mb-6 flex items-center gap-3">
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-gray-500 transition hover:text-gray-800"
      >
        ← Back
      </button>
      <span className="text-gray-300">|</span>
      <h1 className="text-xl font-semibold">Book Details</h1>
    </div>
  );
}

export default BookDetailPageHeader;
