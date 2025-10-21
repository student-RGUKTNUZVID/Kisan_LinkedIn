import React from "react";
import "./ourServices.css";

export default function OurServices() {
  const backgroundStyle = {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0)), 
                              url("/services.jpg")`, // Ensure the image is inside 'public/'
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
  return (
    <div className="ourServices" style={backgroundStyle}>
      <div className="ourServicesContent">
        <h1 className="servicesTitle">OUR SERVICES</h1>
        <p className="servicesSubtitle">
          Connecting farmers with skilled workers for a seamless farming
          experience.
        </p>

        <div className="servicesSection">
          <h2 className="servicesHeading">For Farmers</h2>
          <ul className="servicesList">
            <li className="servicesItem">Post Your Work</li>
            <li className="servicesItem">Search for Workers</li>
            <li className="servicesItem">Rate & Review Workers</li>
          </ul>
        </div>

        <div className="servicesSection">
          <h2 className="servicesHeading">For Workers</h2>
          <ul className="servicesList">
            <li className="servicesItem">Find Jobs</li>
            <li className="servicesItem">Create Your Profile</li>
            <li className="servicesItem">Get Hired</li>
          </ul>
        </div>

        <div className="servicesSection">
          <h2 className="servicesHeading">Communication & Support</h2>
          <ul className="servicesList">
            <li className="servicesItem">In-App Messaging</li>
            <li className="servicesItem">Real-time Notifications</li>
          </ul>
        </div>

        <div className="ctaSection">
          <button className="ctaButton">Get Started</button>
        </div>
      </div>
    </div>
  );
}
