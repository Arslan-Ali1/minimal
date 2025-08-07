import React from "react";

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-white">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <img src="/Frame.png" alt="hero-img" className="img-fluid" />
            </div>
            <div className="col-md-6">
              <div style={{ maxWidth: "661px" }}>
                <h2 className="fw-bold" style={{ fontSize: "45px", color: "#4D4D4D" }}>
                  The unseen of spending three years at Pixelgrade
                </h2>
                <p className="text-muted" style={{ fontSize: "18px" }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum...
                </p>
                <button
                  className="btn text-white"
                  style={{
                    width: "151px",
                    backgroundColor: "#4CAF4F",
                    padding: "14px 32px",
                    border: "none",
                    fontSize: "16px"
                  }}
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ backgroundColor: "#F5F7FA" }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
              <h4 className="fw-bold" style={{ fontSize: "40px", color: "#4D4D4D" }}>
                Helping a local <span style={{ color: "#4CAF4F" }}>business reinvent itself</span>
              </h4>
              <p style={{ fontSize: "18px", color: "#18191F" }}>
                We reached here with our hard work and dedication
              </p>
            </div>
            <div className="col-md-6">
              <div className="row">
                {[
                  { icon: "/Icon 4.png", value: "2,245,341", label: "Members" },
                  { icon: "/Icon 5.png", value: "46,328", label: "Clubs" },
                  { icon: "/Icon 6.png", value: "828,867", label: "Event Bookings" },
                  { icon: "/Icon 7.png", value: "1,926,436", label: "Payments" },
                ].map((stat, i) => (
                  <div className="col-6 mb-4" key={i}>
                    <div className="d-flex align-items-center">
                      <img src={stat.icon} alt="" style={{ width: "32px", height: "30px" }} />
                      <div className="ms-3">
                        <h5 className="mb-0" style={{ fontSize: "28px", color: "#4D4D4D" }}>{stat.value}</h5>
                        <p className="mb-0 text-muted">{stat.label}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Design Section */}
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <img src="/pana.png" alt="footer-img" className="img-fluid" />
          </div>
          <div className="col-md-6">
            <h4 className="fw-bold" style={{ fontSize: "40px", color: "#4D4D4D" }}>
              How to design your site footer like we did
            </h4>
            <p className="text-muted mt-3 mb-4" style={{ fontSize: "14px" }}>
              Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt...
            </p>
            <button className="btn text-white" style={{
              backgroundColor: "#4CAF4F",
              width: "151px",
              height: "52px",
              borderRadius: "4px",
              padding: "14px 32px",
              border: "none"
            }}>
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 text-center">
              <img src="/tesla.png" alt="Tesla Logo" className="img-fluid" style={{ maxWidth: "326px" }} />
            </div>
            <div className="col-md-6">
              <p className="text-muted" style={{ fontSize: "16px", lineHeight: "24px" }}>
                Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui...
              </p>
              <h6 className="fw-bold" style={{ color: "#4CAF4F", fontSize: "20px" }}>Tim Smith</h6>
              <p className="text-muted">British Dragon Boat Racing Association</p>
              <div className="d-flex flex-wrap gap-3 align-items-center mt-3">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <img key={i} style={{ width: "40px", height: "40px" }} src={`/Logo ${i}.png`} alt={`Client ${i}`} />
                ))}
              </div>
              <a href="#" className="d-block mt-3 fw-bold" style={{ color: "#4CAF4F", fontSize: "20px" }}>
                Meet all customers →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Section */}
      <div className="container py-5">
        <h4 className="fw-bold text-center mb-3" style={{ fontSize: "36px", color: "#4D4D4D" }}>
          Caring is the new marketing
        </h4>
        <p className="text-center mx-auto mb-5" style={{ maxWidth: "628px", color: "#717171" }}>
          The Nexcent blog is the best place to read about the latest membership insights, trends and more.
        </p>
        <div className="row">
          {[1, 2, 3].map(i => (
            <div className="col-md-4 mb-5" key={i}>
              <div className="card border-0 shadow-sm position-relative">
                <img src={`/blog${i}.png`} className="card-img-top" alt={`Blog ${i}`} />
                <div className="card position-absolute shadow p-3" style={{
                  width: "90%",
                  left: "5%",
                  bottom: "-40px",
                  borderRadius: "10px"
                }}>
                  <h6 className="fw-bold text-center" style={{ color: "#717171", fontSize: "20px" }}>
                    {
                      i === 1 ? "Creating Streamlined Safeguarding Processes with Oneflow" :
                      i === 2 ? "What are your safeguarding responsibilities and how can you manage them?" :
                      "Revamping the Membership Model with Triathlon Australia"
                    }
                  </h6>
                  <a href="#" className="text-success fw-bold d-block text-center mt-2">
                    Read more →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
