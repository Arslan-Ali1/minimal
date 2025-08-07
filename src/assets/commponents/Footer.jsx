import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Footer() {
  return (
    <>
      {/* CTA Section */}
      <div className="bg-light w-100 py-5">
        <div className="container text-center">
          <h3 className="fw-bold mb-4" style={{ fontSize: "2.5rem", color: "#263238" }}>
            Pellentesque suscipit fringilla libero eu.
          </h3>
          <button
            className="btn"
            style={{
              backgroundColor: "#4CAF4F",
              color: "white",
              borderColor: "#4CAF4F",
              borderRadius: "4px",
              padding: "14px 32px",
            }}
          >
            Get Demo →
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white pt-5 pb-4">
        <div className="container">
          <div className="row gy-4">

            {/* Nexcent Logo and Info */}
            <div className="col-md-3 text-center text-md-start " >
              <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-3">
                <img src="/Icon.png" alt="Logo" width="30" height="24" className="me-2" />
                <h4 className="mb-0">Nexcent</h4>
              </div>
              <p className="mb-1">Copyright © 2020 Nexcent Ltd.</p>
              <p className="mb-3">All rights reserved</p>
              <div className="d-flex justify-content-center justify-content-md-start gap-3 ">
                <i className="bi bi-instagram fs-5"></i>
                <i className="bi bi-dribbble fs-5"></i>
                <i className="bi bi-twitter fs-5"></i>
                <i className="bi bi-youtube fs-5"></i>
              </div>
            </div>

            {/* Company */}
            <div className="col-md-2 text-center text-md-start">
              <h6 className="text-uppercase mb-3">Company</h6>
              <ul className="list-unstyled">
                <li><a href="#" className="text-white text-decoration-none">About us</a></li>
                <li><a href="#" className="text-white text-decoration-none">Blog</a></li>
                <li><a href="#" className="text-white text-decoration-none">Contact us</a></li>
                <li><a href="#" className="text-white text-decoration-none">Pricing</a></li>
                <li><a href="#" className="text-white text-decoration-none">Testimonials</a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="col-md-2 text-center text-md-start">
              <h6 className="text-uppercase mb-3">Support</h6>
              <ul className="list-unstyled">
                <li><a href="#" className="text-white text-decoration-none">Help center</a></li>
                <li><a href="#" className="text-white text-decoration-none">Terms of service</a></li>
                <li><a href="#" className="text-white text-decoration-none">Legal</a></li>
                <li><a href="#" className="text-white text-decoration-none">Privacy policy</a></li>
                <li><a href="#" className="text-white text-decoration-none">Status</a></li>
              </ul>
            </div>

            {/* Subscribe */}
            <div className="col-md-5 text-center text-md-start">
              <h6 className="text-uppercase mb-3">Stay up to date</h6>
              <div className="input-group">
                <input
                  type="email"
                  className="form-control bg-light"
                  style={{
                    borderRadius: "8px",
                    opacity: 0.6,
                    maxWidth: "300px"
                  }}
                  placeholder="Your email address"
                />
                <button
                  className="btn btn-secondary ms-2"
                  type="button"
                  style={{
                    color: "white",
                    borderRadius: "8px"
                  }}
                >
                  <i className="bi bi-send"></i>
                </button>
              </div>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
}
