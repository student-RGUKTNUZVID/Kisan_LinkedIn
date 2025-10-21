import "./home.css";
import React from "react";
import { Link } from "react-router-dom";

const Homepage = () => {
  return (
    <div id="google_translate_element">
      <div className="video-container home-video-container">
        <video autoPlay loop muted playsInline>
          <source
            src="https://res.cloudinary.com/dysrneltr/video/upload/v1744730766/WhatsApp_Video_2025-03-26_at_11.50.12_AM_dkya68.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="content">
        <h1>Empowering Farmers Through Digital Connections</h1>
        <p>
          Kisan LinkedIn bridges the gap between farmers and agricultural
          experts, providing guidance on millet farming, modern techniques, and
          better market access—empowering farmers with knowledge and growth
          opportunities.
        </p>
        <div className="button-container">
          <Link to="/farmer" className="btn">
            Post Job
          </Link>
          <Link to="/worker" className="btn">
            Find Work
          </Link>
        </div>
      </div>

      <div className="info-section">
        <div className="info-box">
          <h2>What is Kisan LinkedIn?</h2>
          <p>
            *KisanLinkedIn* is a platform where farmers can post
            agriculture-related jobs like harvesting, planting, or tractor work,
            and nearby workers can view these posts and contact the farmer for
            the job. It works like LinkedIn but is focused on connecting farmers
            and laborers for rural/agricultural work. The goal is to make it
            easier for farmers to find help and for workers to
            find jobs quickly.
          </p>
        </div>
        <div className="info-box">
          <h2>Why Farmers Choose Kisan LinkedIn?</h2>
          <p>
            *Farmers choose KisanLinkedIn* because it makes it easy to find
            workers when they need help. Instead of asking around in the village
            or waiting, they can just post a job, and nearby laborers can
            contact them directly. It saves time, reduces stress during busy
            seasons like harvesting, and helps them get skilled workers faster.
          </p>
        </div>
        {
          <div className="info-box">
            <h2>Why workers choose Kisan LinkedIn?</h2>
            <p>
              Workers choose Kisan LinkedIn because it provides easy access to
              local agricultural job opportunities and allows direct
              communication with farmers, ensuring transparency and quicker job
              arrangements.Additionally, the platform gives workers a digital
              profile, offering flexibility in job types and hours, all while
              creating a trustworthy environment.
            </p>
          </div>
        }
      </div>
    </div>
  );
};

export default Homepage;
