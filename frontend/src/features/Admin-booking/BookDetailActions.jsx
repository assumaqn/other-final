import { FaRegTrashCan } from "react-icons/fa6";
import { HiOutlinePencilSquare } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import { useProvider } from "../../Context/context";
import DeleteModal from "../../ui/DeleteModal";
import { useDeleteBook } from "../manager-dashboard/useDeleteBook";

function BookDetailActions({ book, profile }) {
  const { setIsModalOpen, showDeleteModal, setShowDeleteModal } = useProvider();
  const { bookDelete, isPending } = useDeleteBook();

  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-5">
      <button
        onClick={() => setIsModalOpen(book.id)}
        className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700"
      >
        <HiOutlinePencilSquare className="text-lg" />
        Edit Book
      </button>

      {profile.role === "manager" && (
        <button
          onClick={() => setShowDeleteModal(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-red-700"
        >
          <FaRegTrashCan className="text-lg" />
          Delete Book
        </button>
      )}

      {showDeleteModal && (
        <DeleteModal
          isPending={isPending}
          bookName={book.book_name}
          onCancel={() => setShowDeleteModal(false)}
          onConfirm={() => {
            bookDelete(book.id, {
              onSettled: () => {
                navigate(-1);
                setShowDeleteModal(false);
              },
            });
          }}
        />
      )}
    </div>
  );
}

export default BookDetailActions;
