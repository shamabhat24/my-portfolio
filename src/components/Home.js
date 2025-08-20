import React, { useState } from "react";
import "./Home.css";
import myphoto from "../Assets/photo.jpg";

function Home() {
  const [showContact, setShowContact] = useState(false); 

  return (
    <div className="home-container">

      <div className="text-section">
        <h1 className="fade-in">
          <span className="hello">Hello,</span>
          <br />
          I'm <span className="name">Shama</span>
        </h1>
        <h3>
          Electronics & Communication Engineer | Singer | Drama Enthusiast
        </h3>
        <p>
          "Passionate about technology, performing arts, and creating meaningful
          projects that make life easier."
        </p>

        <div className="buttons">
          <a
            href="http://linkedin.com/in/shama-bhat-ba74a132a"
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="https://github.com/shamabhat24"
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            href="https://instagram.com/shama_bhat24"
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
          >
            <i className="fab fa-instagram"></i>
          </a>
          
          <button
            className="contact-btn"
            onClick={() => setShowContact(!showContact)}
          >
            {showContact ? "Hide Contact" : "Contact Me"}
          </button>
        </div>

        {showContact && (
          <div className="contact-info">
            <p>
              Email:{" "}
              <a href="mailto:shamabhat24@gmail.com">shamabhat24@gmail.com</a>
            </p>
            <p>
              Phone: <a href="tel:+916361543740">+91 63615 43740</a>
            </p>
          </div>
        )}
      </div>

      <div className="image-section">
        <div className="photo-border">
          <img src={myphoto} alt="Shama" className="profile-photo" />
        </div>
      </div>
    </div>
  );
}

export default Home;
