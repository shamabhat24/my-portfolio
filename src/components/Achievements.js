import React from "react";
import "./Achievements.css";

function Achievements() {
  const achievements = [
    "Completed RTL Design Training, gaining hands-on experience with verilog/VHDL.",
    'Conducted One day seminar on " IOT-Sensors-Embedded-IOT "',
    "Participated in Smart India Hackathon 2025.",
    "Organized cultural events and hosted technical seminars in college."
  ];

  return (
    <div className="achievements-section">
      <h2>My Achievements</h2>
      <ul className="achievements-list">
        {achievements.map((item, index) => (
          <li key={index} className="achievement-item">
            <span className="bullet"></span>
            <p>{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Achievements;