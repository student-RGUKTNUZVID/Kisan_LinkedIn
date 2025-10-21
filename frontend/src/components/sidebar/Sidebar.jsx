import "./sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebarItem">
        <span className="sidebarTitle">ABOUT THIS</span>
        <img className="img" src="/img8.jpg" alt="img" />
        <p>
          A digital platform connecting farmers and laborers, allowing farmers
          to post work listings and laborers to find work opportunities.{" "}
          <br></br>
          <br></br>Kisan LinkedIn is a revolutionary digital platform designed
          to connect farmers with the skilled laborers in the agriculture
          sector. It aims to solve the problem of labor shortage by allowing
          farmers to post job listings for various agricultural tasks, from
          planting crops to harvesting, irrigation, and more. On the other side,
          laborers can search and apply for work opportunities based on their
          skills and location, helping them find employment easily. <br></br>
          <br></br> The platform is not just about job matching; it’s about
          creating a strong, sustainable agricultural ecosystem where both
          farmers and laborers can thrive. With the use of technology, we
          streamline the entire process, making it easier for farmers to find
          reliable workers, and for laborers to access consistent income
          opportunities.
          <br></br>
          <br></br>
          Our goal is to empower the agricultural sector, support farmers with
          dependable help, and ensure laborers have fair wages and work
          opportunities. We’re committed to improving the livelihoods of those
          working at the heart of agriculture, fostering community growth, and
          advancing the agricultural industry for future generations.
        </p>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle"> CATEGORIES</span>
        <ul className="sidebarList">
          <li className="sidebarListItem">Farmer</li>
          <li className="sidebarListItem">Worker</li>
          <li className="sidebarListItem">Crops</li>
          <li className="sidebarListItem">Pesticides</li>
          <li className="sidebarListItem">Land</li>
          <li className="sidebarListItem">Tech</li>
          <li className="sidebarListItem">Fertilizers</li>
          <li className="sidebarListItem">Irrigation</li>
          <li className="sidebarListItem">Machinery</li>
          <li className="sidebarListItem">Organic </li>
          <li className="sidebarListItem">Education </li>
          <li className="sidebarListItem">weather</li>
          <li className="sidebarListItem">Soil</li>
          <li className="sidebarListItem">Employment</li>
          <li className="sidebarListItem">Cooperatives</li>
        </ul>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle">FOLLOW US</span>
        <div className="sidebarSocial">
          <i className="sidebarIcon fa-brands fa-square-facebook"></i>
          <i className="sidebarIcon fa-brands fa-square-twitter"></i>
          <i className="sidebarIcon fa-brands fa-square-pinterest"></i>
          <i className="sidebarIcon fa-brands fa-square-instagram"></i>
        </div>
      </div>
    </div>
  );
}
