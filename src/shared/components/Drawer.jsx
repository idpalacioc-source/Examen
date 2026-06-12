import { NavLink } from "react-router-dom";

const Drawer = () => {
  return (
    <aside className="drawer">
      <nav>
        <ul>
          <li>
            <NavLink to="/productos" className={({ isActive }) => (isActive ? "activo" : "")}>
              Product
            </NavLink>
          </li>
          <li>
            <NavLink to="/usuarios" className={({ isActive }) => (isActive ? "activo" : "")}>
              Users
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Drawer;
