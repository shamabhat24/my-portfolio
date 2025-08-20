import React from "react";
import "./Skills.css";

function Skills() {
  const skills = ["Python", "Microcontrollers", "HDL", "VHDL", "Verilog"];

  return (
    <div className="skills-section">
      
      <h2 className="fade-in">My Skills</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skills;