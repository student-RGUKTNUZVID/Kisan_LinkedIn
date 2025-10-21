import React from "react";
import "./about.css"; // Import CSS file

const About = () => {
  return (
    <div className="main">
      {/* Section 1: About Kisan LinkedIn */}
      <div className="welcome top-section">
        {/* Text Section */}
        <div className="text">
          <h2 className="title">About Kisan LinkedIn</h2>
          <p className="description">
            Welcome to <span className="highlight">Kisan LinkedIn</span>, a
            unique job platform designed to bridge the gap between farmers and
            skilled workers in the agricultural sector. Our platform empowers
            farmers to find educated workers for their farming needs while
            helping skilled workers secure meaningful employment in agriculture.
          </p>
        </div>

        {/* Image Section */}
        <div className="image">
          <img src="/img19.jpg" alt="Farmers Working" className="img" />
        </div>
      </div>

      {/* Section 2: From Vision to Reality */}
      <div className="welcome reverse">
        {/* Image Section */}
        <div className="image">
          <img src="/img17.jpg" alt="Kisan LinkedIn Vision" className="img" />
        </div>

        {/* Text Section */}
        <div className="text">
          <h2 className="title">From Vision to Reality</h2>
          <p className="description">
            Kisan LinkedIn was founded with a vision to transform the hiring
            landscape for agriculture. We connect farmers with skilled workers
            to ensure fair opportunities, transparency, and better livelihoods
            for rural communities.The idea for Kisan LinkedIn was born out of
            the need to connect educated workers with agricultural job
            opportunities in rural areas. Many farmers struggle to find skilled
            labor, while many workers from agricultural backgrounds seek jobs
            that match their expertise. <br />
            <br />
            To solve this challenge, we created a user-friendly platform where:
            Farmers can post job requirements for various agricultural tasks.
            Educated workers can browse and apply for jobs that match their
            skills. A seamless chat system allows both parties to communicate
            directly. Profiles, ratings, and reviews help build trust and ensure
            reliability. With Kisan LinkedIn, we aim to revolutionize the
            agricultural workforce by ensuring timely hiring, fair wages, and a
            transparent job process.
          </p>
        </div>
      </div>

      {/* Section 3: Our Values */}
      <section className="values-section">
        <h2 className="values-title">Our Values</h2>
        <div className="values-container">
          {/* Innovation */}
          <div className="value-item">
            <img
              src="/inno.jpg"
              alt="innovation Icon"
              className="value-icon1"
            />
            <h3>Innovation</h3>
            <p>We continuously strive to improve our platform.</p>
          </div>

          {/* Excellence */}
          <div className="value-item">
            <img
              src="/excellence.png"
              alt="Excellence Icon"
              className="value-icon"
            />
            <h3>Excellence</h3>
            <p>We are committed to providing the highest quality service.</p>
          </div>

          {/* Integrity */}
          <div className="value-item">
            <img
              src="/integrity.png"
              alt="Integrity Icon"
              className="value-icon"
            />
            <h3>Integrity</h3>
            <p>We operate with transparency and honesty.</p>
          </div>

          {/* Community */}
          <div className="value-item">
            <img
              src="/community.jpg"
              alt="Community Icon"
              className="value-icon"
            />
            <h3>Community</h3>
            <p>We foster a supportive, inclusive community.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
