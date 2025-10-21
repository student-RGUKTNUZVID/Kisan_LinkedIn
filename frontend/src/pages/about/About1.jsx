import "./about.css";

export default function About() {
  const backgroundStyle = {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)), 
                                      url("/about.jpg")`, // Ensure the image is inside 'public/'
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
  return (
    <div className="about-container" style={backgroundStyle}>
      <h1>About Us</h1>
      <p>
        Welcome to our project! We are dedicated to providing innovative and
        impactful solutions. Our aim is to simplify the process for both farmers
        and workers by connecting them through an easy-to-use platform — **Kisan
        LinkedIn**.
      </p>

      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to bridge the gap between farmers and educated workers.
          By providing a space where farmers can post job requirements and
          workers can apply for them, we aim to empower rural communities and
          improve livelihoods.
        </p>
      </div>

      <div className="about-section">
        <h2>Our Values</h2>
        <ul>
          <li>Empathy: Understanding the needs of both farmers and workers.</li>
          <li>
            Innovation: Bringing modern solutions to traditional challenges.
          </li>
          <li>Community: Creating a supportive environment for all users.</li>
          <li>Trust: Building a platform where people feel safe and valued.</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>Our Project</h2>
        <p>
          **Kisan LinkedIn** is a full-stack platform designed to connect
          farmers with educated workers. Through this project, we aim to create
          a space where workers can easily find agricultural jobs, and farmers
          can find reliable help.
        </p>
      </div>
    </div>
  );
}
