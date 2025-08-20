import React from "react";
import "./Projects.css";

function Projects() {
  const projectList = [
    {
      title: "Voice-Activated Home Automation",
      desc: "A smart system to help elderly and disabled individuals control appliances using voice commands."
    },
    {
      title: "Subnetted IPv4 Addressing (Cisco Packet Tracer)",
      desc: "Designed and implemented a subnetting scheme with router & switch configurations."
    },
    {
      title: "Automatic Night Light using BJT",
      desc: "Circuit-based project where a BJT automatically switches ON a light when it’s dark."
    },
    {
      title: " Smart Glove for Sign Language Translation",
      desc:"A wearable device that detects hand gestures and convert them into text or speech, enablind smoother communication between sign language users and others."
    }
  ];

  return (
    <div className="projects-section" id="projects">
      <h2 className="fade-in">My Projects</h2>
      <div className="projects-container">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
