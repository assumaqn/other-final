import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useUser } from "../features/authentication/useUser";
import { useBook } from "../features/Admin-booking/useBook";

function Header() {
  const location = useLocation();

  const navigate = useNavigate();
  const { id } = useParams();
  const { data } = useBook(id);
  const activePage = location.pathname.split("/").filter(Boolean).pop();
  const formatted = id
    ? data?.book_name
    : activePage?.charAt(0).toUpperCase() + activePage?.slice(1);
  const { user } = useUser();
  const { fullName, role, avatar } = user?.user_metadata || {};
  ////to get the role
  function handleClick() {
    navigate(`/${role}/profile`);
  }
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-10 shadow-sm">
      <h1 className="text-lg font-semibold text-gray-800">{formatted}</h1>

      <button className="flex items-center gap-4" onClick={() => handleClick()}>
        <img
          className="h-8 w-8 rounded-full border object-cover"
          alt="profile"
          src={avatar}
        />
        <span className="text-sm font-medium">
          {fullName}
          <span className="text-gray-300"> ({role})</span>
        </span>
      </button>
    </header>
  );
}

export default Header;
