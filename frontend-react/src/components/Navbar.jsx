import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          <i className="fas fa-rocket me-2"></i>
          Mini-Redsocial
        </NavLink>

        <ul className="navbar-nav flex-row ms-auto">
          <li className="nav-item">
            <NavLink
              className="nav-link px-3 rounded-pill mx-1"
              to="/"
              style={{ transition: "all 0.3s ease" }}
            >
              Inicio
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              className="nav-link px-3 rounded-pill mx-1"
              to="/usuarios"
              style={{ transition: "all 0.3s ease" }}
            >
              Usuarios
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
