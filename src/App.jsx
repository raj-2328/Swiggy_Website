import React from "react";
import Header from "./auth/Header";
import "./App.css";

function App() {
  return (
    <>
      {/* Header section with marquee */}
      <div className="Header-section">
        <header>
          <marquee behavior="scroll" direction="left">
            Welcome to Swiggy !!
          </marquee>
        </header>
      </div>

      {/* Main content (routes handled in Header component) */}
      <div className="article-section">
        <article>
          <Header   />
        </article>
      </div>



          <hr />
      {/* Footer */}
      <footer className="footer">
        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>Careers</li>
            <li>Swiggy One</li>
          </ul>
        </div>

        <div className="Footer-Contact">
          <h4>Contact</h4>
          <ul>
            <li><a href="/contact"> Help & Support</a>
             </li>
            <li>Partner With Us</li>
            <li>Ride With Us</li>
          </ul>
        </div>

        <div className="footer-codition">
          <h4>Legal</h4>
          <ul>
            <li>
              <a href="/about">Terms & Conditions</a></li>
            <li>Privacy Policy</li>
            <li>Security</li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default App;
