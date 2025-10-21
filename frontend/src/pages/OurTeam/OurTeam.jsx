import React from "react";
import "./OurTeam.css";

const teamMembers = [
  { name: "Vedavyas", img: "m1.jpg" },
  { name: "Gopi", img: "m21.jpg" },
  { name: "Chakravardhan", img: "m3.jpg" },
  { name: "Manoj", img: "m4.jpg" },
  { name: "Pydithallama", img: "img21.jpg" },
];

const OurTeam = () => {
  return (
    <section className="team-section">
      <h1>Meet Our Team</h1>
      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <div className={`team-member member-${index + 1}`} key={index}>
            <div className="img-frame">
              <img src={member.img} alt={member.name} />
            </div>
            <div className="member-name">{member.name}</div>
            <div className="member-role">Full Stack Developer</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurTeam;
