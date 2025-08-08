import React from "react";

export default function Hero() {
  return (
    <div className="bg-light py-5">
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-lg-row">
          {/* Left Side - Text Content */}
          <div className="col-lg-6 text-center text-lg-start mb-4 mb-lg-0">
            <h1
              style={{
                color: "#4D4D4D",
                fontFamily: "Inter",
                fontSize: "64px",
                fontWeight: "700",
                lineHeight: "1.3",
              }}
            >
              Lessons and insights{" "}
        
            </h1>
            <h1 style={{ color: "#4CAF4F",fontFamily: "Inter",
                fontSize: "64px",
                fontWeight: "700",
                lineHeight: "1.3",
               }}>
              from 8 years

            </h1>
            <p
              style={{
                color: "#717171",
                fontSize: "16px",
                marginTop: "16px",
                marginBottom: "24px",
              }}
            >
              Where to grow your business as a photographer: site or social
              media?
            </p>
            <button
              type="button"
              className="btn text-white"
              style={{ backgroundColor: "#4CAF4F", borderColor: "#4CAF4F" }}
            >
              Register
            </button>
          </div>

          {/* Right Side - Image */}
          <div className="col-lg-6 text-center">
            <img
              src="/hero.png"
              alt="Hero"
              className="img-fluid"
              style={{ maxWidth: "100%", height: "auto" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
