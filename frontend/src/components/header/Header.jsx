import { Link } from "react-router-dom"; // ✅ Correct import
import "./header.css";

export default function Header() {
  return (
    <div className="header">
      <div className="headerTitles">
        <span className="headerTitleSm">Kisan</span>
        <span className="headerTitleLg">LinkedIn</span>
      </div>
      <img className="headerImg" src="/img1.png" alt="img" />

      {/* Use Link instead of link */}
      <Link to="/worker">
        <button className="hero-button left">
          <i className="fa-brands fa-google-play"></i> Find Work
        </button>
      </Link>

      <Link to="/farmer">
        <button className="hero-button right">
          <i className="fa-brands fa-google-play"></i> Post Work
        </button>
      </Link>
    </div>
  );
}
