import { useParams } from "react-router-dom";
import { useProvider } from "../../Context/context";
import Modal from "../../ui/Modal";
import { useCurrentUser } from "../User/useCurrentUser";
import BookDetailActions from "./BookDetailActions";
import BookDetailBody from "./BookDetailBody";
import BookdetailHeader from "./BookdetailHeader";
import BookDetailPageHeader from "./BookDetailPageHeader";
import { useBook } from "./useBook";
function BookDetail() {
  const { setIsModalOpen, isModalOpen } = useProvider();
  const { profile } = useCurrentUser();
  const { id } = useParams();
  const { data: book } = useBook(id);
  // console.log(book);

  return (
    <div className="mx-auto max-w-5xl p-4">
      <BookDetailPageHeader />
      <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
        {/* Image */}
        <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <img
            src={book?.bookImage}
            alt={book?.book_name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-6">
          <div className="space-y-5">
            <BookdetailHeader book={book} />
            <BookDetailBody book={book} />
          </div>
          <BookDetailActions book={book} profile={profile} />
        </div>
      </div>
      {isModalOpen && (
        <Modal onSetModal={setIsModalOpen} editId={isModalOpen} />
      )}
    </div>
  );
}

export default BookDetail;
