import React from "react";
import "./Aboutme.css";
import myphoto from "../Assets/photo.jpg"; // replace with your photo

function Aboutme() {
  return (
    <div className="about-section" id="about">
      <div className="about-container">
        <div className="about-left">
          <img src={myphoto} alt="Shama" className="about-img" />
        </div>
        <div className="about-right">
          <h2 className="about-title">About Me</h2>
          <p className="about-text">
            Hi, I'm <span className="highlight">Shama</span>, a passionate{" "}
            <span className="focus">Electronics & Communication Engineer</span>{" "}
            with a creative spark for <span className="highlight">singing</span>,{" "}
            <span className="highlight">drama</span>, and{" "}
            <span className="highlight">technology</span>. I enjoy building
            impactful projects, learning new skills, and expressing myself
            through art & innovation.
          </p>
          <ul className="about-list">
            <li>🎤 Singer & Performer</li>
            <li>🎭 Drama & Creative Arts</li>
            <li>💻 Engineering Projects & Coding</li>
            <li>🌍 Always eager to learn & explore</li>
          </ul>
          
        </div>
      </div>
    </div>
  );
}

export default Aboutme;
