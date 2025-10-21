import "./register.css";

export default function Register() {
  const backgroundStyle = {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start", // Align content to the left
    paddingLeft: "20%", // Add some left padding
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)), 
                          url("/register.jpg")`, // Ensure the image is inside 'public/'
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
  return (
    <div className="register" style={backgroundStyle}>
      <span className="registerTitle">Register</span>
      <form className="registerForm">
        <label>UserName</label>
        <input
          type="text"
          className="registerInput"
          placeholder="Enter your user name..."
        />
        <label>Email</label>
        <input
          type="text"
          className="registerInput"
          placeholder="Enter your email..."
        />
        <label>Password</label>
        <input
          type="password"
          className="registerInput"
          placeholder="Enter your password..."
        />
        <button className="registerButton">Register</button>
      </form>
    </div>
  );
}
