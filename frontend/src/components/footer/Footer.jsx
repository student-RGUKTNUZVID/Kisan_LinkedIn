import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa6";
import { MdPhone, MdEmail } from "react-icons/md";
import "./footer.css";

const Footer = () => {
  const phoneNumber = "+919347393526";
  const message = "hello! i want to connect with you.";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Left - Logo & Description */}
        <div className="footer-logo">
        <img className="topleftImg1" src="/logo-cropped.png" alt="logo Profile" />

          <p className="text">
            Kisan LinkedIn bridges the gap between farmers and skilled workers
            by offering a platform to connect, collaborate, and grow together.
            enables farmers to post job opportunities and workers to find
            agricultural work.
          </p>
          <div className="footer-social">
            <a
              href="https://www.facebook.com/@KisanLinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.youtube.com/@KisanLinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube />
            </a>
            <a
              href="https://www.instagram.com/@KisanLinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp />
            </a>
            <a
              href="https://twitter.com/@I234In"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#1DA1F2",
                fontSize: "24px",
                textDecoration: "none",
              }}
            >
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Center - Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
            <li>
              <a href="/farmer">Farmer</a>
            </li>
            <li>
              <a href="/worker">Worker</a>
            </li>
            <li>
              <a href="/OurTeam">Ournteam</a>
            </li>
          </ul>
        </div>

        {/* Right - Contact Information */}
        <div className="footer-contact">
          <h3>Address</h3>
          <p>
            Rajiv Gandhi University of knowledge Technologies, Nuzvid, Eluru
            District-521202, Andhra pradesh, India.
          </p>

          <h3>Contact Us</h3>
          <p className="phone">
            <a
              className="ph"
              href="tel:+919347393526"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MdPhone /> +91 9347393526
            </a>
          </p>
          <p className="email">
            <a
              className="mail"
              href="mailto:Kisanlinkedin@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MdEmail /> KisanLinkedIn@gmail.com
            </a>
          </p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>Copyright © 2025. All rights reserved to Kisan LinkedIn.</p>
      </div>
    </footer>
  );
};

export default Footer;
