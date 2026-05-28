import { Link } from "react-router-dom";

function Button({ children, onClick, type = "submit", isActive, to }) {
  if (to)
    return (
      <Link
        to={to}
        onClick={onClick}
        className={`inline-flex h-9 items-center gap-2 justify-self-end rounded-md border px-4 py-2 text-sm font-medium ${isActive ? "bg-blue-500" : " "}`}
      >
        {children}
      </Link>
    );
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex h-9 items-center gap-2 justify-self-end rounded-md border px-4 py-2 text-sm font-medium ${isActive ? "bg-blue-500" : " "}`}
    >
      {children}
    </button>
  );
}

export default Button;
