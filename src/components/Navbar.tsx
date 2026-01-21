import { NavLink } from "react-router-dom";

const linkBase = "px-1 py-1 text-black hover:text-gray-700 transition";

const Navbar = () => {
  return (
    <nav className="flex gap-6 justify-end mt-4 font-normal">
      <NavLink
        to={"/"}
        end
        className={({ isActive }) =>
          `${linkBase} ${isActive ? "underline underline-offset-4" : ""}`
        }
      >
        Ana sayfa
      </NavLink>
      <NavLink
        to={"/projects"}
        className={({ isActive }) =>
          `${linkBase} ${isActive ? "underline underline-offset-4" : ""}`
        }
      >
        Projeler
      </NavLink>
    </nav>
  );
};

export default Navbar;
