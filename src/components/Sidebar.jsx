import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="brand">Udemy Inter. school</div>
      <nav className="nav">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/teachers"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Teachers
        </NavLink>
        <NavLink to="#" className="nav-link">
          Students
        </NavLink>
        <NavLink to="#" className="nav-link">
          Billing
        </NavLink>
        <NavLink to="#" className="nav-link">
          Settings and profile
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
