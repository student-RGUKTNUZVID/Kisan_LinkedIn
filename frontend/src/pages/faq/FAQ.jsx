import "./faq.css";

export default function FAQ() {
  const backgroundStyle = {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)), 
                                          url("/img4.png")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
  return (
    <div style={backgroundStyle}>
      <div className="faq">
        <h1>This page is Under Construction......</h1>
      </div>
    </div>
  );
}
