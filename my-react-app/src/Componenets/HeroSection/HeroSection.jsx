// src/Componenets/HeroSection/HeroSection.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import "./HeroSection.css";
import img1 from "../../assets/cofffee_image.png";

function HeroSection() {
  return (
    <section className="hero_section">
      <div className="section_container">
        <div className="hero_container">
          <div className="text_section">
            <h2>Fuel Your Passion</h2>
            <h3>Discover the Magic in Every Cup</h3>
            <p>
              Welcome to our coffee paradise, where every bean tells a story and
              every cup sparks.
            </p>

            <div className="hero_section_button">
              <Link to="/contact">
                <button className="button">Make an Enquiry</button>
              </Link>
              <Link to="/book-table">
                <button className="button">Book A Table</button>
              </Link>
            </div>
          </div>

          <div className="image_section">
            <img src={img1} alt="Coffee" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
