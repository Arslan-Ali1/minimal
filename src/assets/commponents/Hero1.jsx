import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Hero1() {
  const features = [
{
  title: 'Membership Organisations',
  desc: 'Our membership management software provides full automation of membership renewals and payments',
  icon: (<div className="d-flex justify-content-center align-items-center" style={{backgroundColor: "#E8F5E9",width: "50px",height: "49px",marginTop: "7px",marginLeft: "auto",marginRight: "auto",borderTopLeftRadius: "18px",borderTopRightRadius: "5px",borderBottomRightRadius: "10px",borderBottomLeftRadius: "5px",
}}>
  <img src="/Vector.png" alt="" style={{ width: "48px", height: "24px", objectFit: "contain", marginRight:"35px" }} />
</div>
  )},


    {
      title: 'National Associations',
      desc: 'Our membership management software provides full automation of membership renewals and payments',
      icon: (<div className="d-flex justify-content-center align-items-center" style={{backgroundColor: "#E8F5E9",width: "50px",height: "49px",marginTop: "7px",marginLeft: "auto",marginRight: "auto",borderTopLeftRadius: "18px",borderTopRightRadius: "5px",borderBottomRightRadius: "10px",borderBottomLeftRadius: "5px",
}}>
  <img src="/Vector1.png" alt="" style={{ width: "60px", height: "36px", objectFit: "contain", marginRight:"35px" }} />
</div>
  )
    },
    {
      title: 'Clubs And Groups',
      desc: 'Our membership management software provides full automation of membership renewals and payments',
      icon:  (<div className="d-flex justify-content-center align-items-center" style={{backgroundColor: "#E8F5E9",width: "50px",height: "49px",marginTop: "7px",marginLeft: "auto",marginRight: "auto",borderTopLeftRadius: "18px",borderTopRightRadius: "5px",borderBottomRightRadius: "10px",borderBottomLeftRadius: "5px",
}}>
  <img src="/Vector2.png" alt="" style={{ width: "80%", height: "45px", objectFit: "contain", marginRight:"35px" }} />
</div>
  )
    },
  ];

  return (
    <div>
      {/* === Clients Section === */}
      <div className="container text-center py-2">
        <h2 className="fw-bold" style={{ fontFamily: "Inter", fontSize: "36px", lineHeight: "44px", color: "#4D4D4D" }}>
          Our Clients
        </h2>
        <p className="text-muted" style={{ fontSize: "16px", lineHeight: "24px", color: "#717171" }}>
          We have been working with some Fortune 500+ clients
        </p>

        <div
          className="d-flex align-items-center flex-wrap  mt-4"
          style={{ Width: '1152px', margin: '0 auto',gap:"11%" }}
        >
          {/* Logos */}
          {["Logo 1.png", "Logo 2.png", "Logo 3.png", "Logo 4.png", "Logo 5.png", "Logo 6.png", "Logo 7.png"].map(
            (logo, idx) => (
              <img
                key={idx}
                
                src={`/${logo}`}
                alt={`Client ${idx + 1}`}
                style={{
                  width: "55px",
                  height: "auto",
                  objectFit: "contain"
                }}
              />
            )
          )}
        </div>
      </div>

      {/* === Features Section === */}
      <div className="bg-white py-5 text-center">
        <div className="container">
          <h3
            className="fw-bold mb-2"
            style={{
              fontFamily: "Inter",
              fontSize: "36px",
              lineHeight: "44px",
              color: "#4D4D4D",
            }}
          >
            Manage your entire community in a single system
          </h3>
          <p
            className="text-muted"
            style={{
              fontFamily: "Inter",
              fontSize: "16px",
              lineHeight: "24px",
              color: "#717171",
            }}
          >
            Who is Nextcent suitable for?
          </p>

          <div className="row justify-content-center mt-4">
            {features.map((feature, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-4 mb-4">
                <div className="p-4 bg-white rounded shadow-sm h-100">
                  <div className="mb-3">{feature.icon}</div>
                  <h5
                    className="fw-bold"
                    style={{
                      fontFamily: "Inter",
                      fontSize: "20px",
                      lineHeight: "28px",
                      color: "#4D4D4D",
                    }}
                  >
                    {feature.title}
                  </h5>
                  <p
                    className="text-muted"
                    style={{
                      fontFamily: "Inter",
                      fontSize: "14px",
                      lineHeight: "20px",
                      color: "#717171",
                    }}
                  >
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
