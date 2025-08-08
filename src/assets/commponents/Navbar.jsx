import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light">
      <div className="container">
        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img src="/Icon.png" alt="Logo" width="30" height="24" className="me-2" />
          <h2 className="mb-0" style={{ fontSize: "20px" }}>Nexcent</h2>
        </a>

        {/* Toggler for mobile */}
        <button
        style={{ boxShadow:"none",outline:"none"}}
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav links and buttons */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-4 text-center">
            <li className="nav-item">
              <a className="nav-link active" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Service</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Feature</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Product</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Testimonial</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">FAQ</a>
            </li>
          </ul>

          {/* Buttons */}
          <div className="d-flex justify-content-center gap-2 mt-3 mt-lg-0">
            <button
              className="btn"
              style={{
                width: "77px",
                height: "40px",
                backgroundColor: "#F5F7FA",
                border: "none",
                color: "#4CAF4F",
                fontFamily: "Inter",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              Login
            </button>
            <button
              className="btn text-white"
              style={{
                width: "77px",
                height: "40px",
                backgroundColor: "#4CAF4F",
                borderRadius: "6px",
              }}
            >
              Signup
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
