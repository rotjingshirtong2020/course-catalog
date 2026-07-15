import { NavLink } from "react-router";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <NavLink to="/">Course Catalog</NavLink>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/category/Beginner"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Beginner
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/category/Intermediate"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Intermediate
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;