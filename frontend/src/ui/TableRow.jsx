import { BiPencil } from "react-icons/bi";
import { BsEye } from "react-icons/bs";
import { FaMinus, FaPlus, FaRegTrashAlt } from "react-icons/fa";
import { FaRegTrashCan } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useProvider } from "../Context/context";
import { useDeleteBook } from "../features/manager-dashboard/useDeleteBook";
import { useCurrentUser } from "../features/User/useCurrentUser";
import { useDeleteUser } from "../features/User/useDeleteUser";
import DeleteModal from "./DeleteModal";
import { createPortal } from "react-dom";
import { useState } from "react";
function TableRow({ item, type, book, i }) {
  const { setIsModalOpen, setEditId } = useProvider();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const { user, profile } = useCurrentUser(); // get current logged in user
  const { bookDelete, isPending } = useDeleteBook();
  const { removeUser, isPending: isDeleting } = useDeleteUser();

  function handleDeleteClick() {
    // check if user is trying to delete themselves
    if (item.id === user?.id) {
      setErrorMessage("You cannot delete your own account");
      return;
    }
    // otherwise show confirmation modal
    setShowDeleteModal(true);
  }

  function handleConfirm() {
    removeUser(item.id, {
      onSuccess: () => setShowDeleteModal(false),
    });
  }

  if (type == "user")
    return (
      <>
        <tr className="border-b transition hover:bg-gray-50" key={item.name}>
          <td className="flex items-center gap-2 px-3 py-3 font-medium text-gray-800">
            <div>
              <img
                className="h-8 w-8 rounded-full border object-cover"
                alt="profile"
                src={item.avatar}
              />
            </div>
            {item.name}
          </td>
          <td className="px-3 py-3 text-gray-600">{item.email}</td>
          <td className="px-3 py-3 text-gray-600">{item.role}</td>
          <td className="px-3 py-3 text-gray-600">
            {/* show error inline if self-delete attempted */}
            {errorMessage && item.id === user?.id && (
              <span className="mr-2 text-xs text-red-500">{errorMessage}</span>
            )}
            <button onClick={handleDeleteClick} className="hover:text-red-900">
              <FaRegTrashAlt color="red" />
            </button>
          </td>
        </tr>

        {/* confirmation modal via portal */}
        {showDeleteModal &&
          createPortal(
            <DeleteModal
              bookName={item.name}
              onCancel={() => setShowDeleteModal(false)}
              onConfirm={handleConfirm}
              isPending={isDeleting}
              id={item.id}
            />,
            document.body,
          )}
      </>
    );

  if (type == "stock-in") {
    const { qty_added, created_at, book_id, user_id } = item;
    return (
      <tr className="border-b transition hover:bg-gray-50" key={user_id}>
        <td className="px-3 py-3 font-medium text-gray-800">
          {book_id?.book_name}
        </td>

        <td className="px-3 py-3 text-gray-600">
          <div className="flex items-center gap-1">
            <FaPlus size={8} color="green" />
            <span>{qty_added}</span>
          </div>
        </td>

        <td className="px-3 py-3 text-gray-600">{user_id?.name}</td>

        <td className="px-3 py-3 text-sm text-gray-500">
          {created_at.split("T")[0]}
        </td>
      </tr>
    );
  }

  if (type == "stock-out") {
    const { qty_removed, created_at, book_id, user_id } = item;
    return (
      <tr className="border-b transition hover:bg-gray-50" key={book_id}>
        <td className="px-3 py-3 font-medium text-gray-800">
          {book_id?.book_name}
        </td>

        <td className="px-3 py-3 text-gray-600">
          <div className="flex items-center gap-1">
            <FaMinus size={5} color="red" />
            <span>{qty_removed}</span>
          </div>
        </td>

        <td className="px-3 py-3 text-gray-600">{user_id?.name}</td>

        <td className="px-3 py-3 text-sm text-gray-500">
          {created_at.split("T")[0]}
        </td>
      </tr>
    );
  }
  if (type == "book") {
    return (
      <tr key={i} className="hover:bg-muted/50 border-b" key={book.boo_name}>
        <td className="px-3 py-2">
          <div className="flex items-center gap-3">
            <img
              src={book.bookImage}
              alt={book.book_name}
              className="h-10 w-8 rounded-sm border object-cover"
            />
            <span className="font-medium">{book.book_name}</span>
          </div>
        </td>

        <td className="px-3 py-2">
          <span className="rounded bg-slate-200 px-2 py-1 text-xs">
            {book.category_id?.name}
          </span>
        </td>

        <td className="px-3 py-2 text-left">{book.qty}</td>
        <td className="px-3 py-2 text-left">{book.price}</td>
        <td className="text-muted-foreground px-3 py-2">
          {book.date_added?.split("T")[0]}
        </td>

        <td className="flex items-center gap-3 px-3 py-2">
          <button
            onClick={() => {
              setEditId(book.id);
              setIsModalOpen(true);
            }}
          >
            <BiPencil size={14} />
          </button>

          <Link
            to={`${book.id}`}
            className="flex h-8 w-8 items-center justify-center rounded-md text-gray-500 transition hover:bg-gray-100 hover:text-green-600"
          >
            <BsEye size={14} />
          </Link>

          {profile.role === "manager" && (
            <button onClick={() => setShowDeleteModal(true)}>
              {" "}
              {/* ✅ local state */}
              <FaRegTrashCan color="red" size={14} />
            </button>
          )}
        </td>

        {showDeleteModal &&
          createPortal(
            <DeleteModal
              bookName={book.book_name}
              id={book.id}
              isPending={isPending}
              onCancel={() => setShowDeleteModal(false)}
              onConfirm={() =>
                // ✅ no need to pass id, already known
                bookDelete(book.id, {
                  onSettled: () => setShowDeleteModal(false),
                })
              }
            />,
            document.body,
          )}
      </tr>
    );
  } else {
    const {
      book_id: { book_name: book },
      action_by: { name: by },
      created_at: date,
      type,
      qty,
    } = item;

    return (
      <tr className="border-b transition hover:bg-gray-50">
        <td className="px-3 py-3 font-medium text-gray-800">{book}</td>
        <td
          className={`rounded-md px-3 py-3 text-gray-600 ${type == "stock-In" ? "text-green-500" : "text-red-600"}`}
        >
          <span className="rounded-md bg-gray-200 px-2 py-1 text-xs">
            {type}
          </span>
        </td>
        <td className="px-3 py-3 text-gray-600">{qty}</td>
        <td className="px-3 py-3 text-gray-600">{by}</td>
        <td className="px-3 py-3 text-sm text-gray-500">
          {date.split("T")[0]}
        </td>
      </tr>
    );
  }
}

export default TableRow;
