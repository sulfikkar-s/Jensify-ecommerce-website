import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Adminepage.css";

function Addminepage() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      {open && (
        <div
          className="overlay"
          onClick={() => setOpen(false)}
        ></div>
      )}

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
      >
        {open ? "✖" : "☰"}
      </button>

      <div className={`sidebar ${open ? "active" : ""}`}>

        <ul>

          <li>
            <NavLink
              to="/Dashboard"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/AddProducts"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              Add Products
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/ManageProducts"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              Manage Products
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/userList"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              User List
            </NavLink>
          </li>

        </ul>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>

      </div>
    </>
  );
}

export default Addminepage;