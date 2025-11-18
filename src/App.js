import React from "react";
import ProfileCard from "./ProfileCard";
import "./ProfileCard.css";
// import codeIcon from "./code-icon.png";

function App() {
  return (
    <div
      className="App"
      style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}
    >
      <ProfileCard
        name="Mubarik Akbar"
        title="Frontend Developer"
        handle="mubarik-akbar"
        status="Online"
        contactText="Contact Me"
        avatarUrl="/mubarik.png"
        showUserInfo={true}
        enableTilt={true}
        enableMobileTilt={false}
        onContactClick={() =>
          window.open(
            "https://www.linkedin.com/in/mubarik-akbar/",
            "_blank",
            "noopener,noreferrer"
          )
        }
      />
    </div>
  );
}

export default App;
