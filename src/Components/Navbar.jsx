import React from "react";
import { NavLink } from "react-router-dom";

let Navbar = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 p-0">
            <nav className="navbar navbar-expand-lg bg-body-tertiary px-3 shadow">
              <NavLink to="/" className="navbar-brand">
                RabbitNTortoise
              </NavLink>
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav">
                  <li className="nav-item">
                    <NavLink to="/" className="nav-link active" aria-current="page">
                      Home
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink to="/addEmployee" className="nav-link">
                      Add Employee
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink to="/" className="nav-link">
                      View Employee
                    </NavLink>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};
export default Navbar;
