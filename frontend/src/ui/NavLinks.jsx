import { NavLink } from "react-router-dom";

function NavLinks({ navLinks }) {
  return (
    <nav className="flex-1 space-y-1">
      {navLinks.map((link) => (
        <NavLink
          key={link.name}
          to={link.href}
          className={({ isActive }) =>
            `mx-4 flex items-center gap-3 px-4 py-3 text-white ${isActive ? "rounded-md bg-gray-700" : ""} hover:rounded-md hover:bg-gray-600`
          }
        >
          {link.icon}
          {link.name}
        </NavLink>
      ))}
    </nav>
  );
}

export default NavLinks;
