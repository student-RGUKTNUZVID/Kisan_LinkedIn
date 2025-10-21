import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./topbar.css";

export default function TopBar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  // Get user phone from localStorage if authenticated
  const userPhone = isAuthenticated ? localStorage.getItem("userPhone") : null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="top">
      {/* Left - Logo */}
      <div className="topLeft">
        <img className="topleftImg" src="/newlogo.png" alt="Logo Profile" />
      </div>

      {/* Center - Navigation Links */}
      <div className="topCenter">
        <ul className="topList">
          <li className="topListItem">
            <Link to="/">HOME</Link>
          </li>
          <li className="topListItem">
            <Link to="/about">ABOUT</Link>
          </li>
          <li className="topListItem">
            <Link to="/farmer">FARMER</Link>
          </li>
          <li className="topListItem">
            <Link to="/worker">WORKER</Link>
          </li>
          <li className="topListItem">
            <Link to="/contact">CONTACT</Link>
          </li>
          <li className="topListItem">
            <Link to="/ourteam">OUR_TEAM</Link>
          </li>
        </ul>
      </div>

      {/* Google Translate Widget */}
      <div id="google_translate_element" className="translateWidget"></div>

      {/* Right - Profile Image & Login/Register Options */}
      <div className="topRight">
        {isAuthenticated ? (
          <>
            {/* Show phone number and logout button when logged in */}
            <span className="userPhone">{userPhone}</span>
            <button onClick={handleLogout} className="authButton logoutBtn">
              Logout
            </button>
            {/* Profile Image Redirects to Profile Page */}
            <Link to="/profile">
              <img className="topImg" src="/profile.jpg" alt="Profile" />
            </Link>
          </>
        ) : (
          <>
            {/* Login button when not logged in */}
            <div className="authButtons">
              <Link to="/signin" className="authButton">
                L0GIN
              </Link>
            </div>
            {/* Profile Image Redirects to Login when not authenticated */}
          </>
        )}
      </div>
    </nav>
  );
}
