import React from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { updateDate } from "../../store/todoSlice";
import { useDispatch } from "react-redux";

export default function Navbar() {
    const dispatch=useDispatch();
  const date=useSelector(state=>state.todos.date);
  function chageDate(e)
  {
console.log(e.target.value);
dispatch(updateDate(e.target.value+""));
  }

  return (
    <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "pink" }}>
      <div className="container-fluid d-flex justify-content-between">
        <div className="navbar-brand fw-bold">Todo Website</div>

        {/* Links with NavLink for active class */}
        <ul className="navbar-nav d-flex flex-row">
          <li className="nav-item mx-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-link active fw-bold text-primary" : "nav-link"
              }
            >
              Anokhi
            </NavLink>
          </li>
          <li className="nav-item mx-2">
            <NavLink
              to="/raju"
              className={({ isActive }) =>
                isActive ? "nav-link active fw-bold text-primary" : "nav-link"
              }
            >
              Raju
            </NavLink>
          </li>
        </ul>

        {/* Date Picker */}
        <input onChange={chageDate} type="date" defaultValue={date} className="form-control w-auto" />
      </div>
    </nav>
  );
}
