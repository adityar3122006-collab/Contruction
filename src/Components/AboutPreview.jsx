import React from 'react';
import { Link } from 'react-router-dom';
import './AboutPreview.css';

function AboutPreview() {
  return (
    <section className="about-preview section-padding">
      <div className="container about-preview-container">
        <div className="about-preview-content">
          <span className="section-tag">ABOUT INFRAVIO</span>
          <h2>Building with Purpose. Creating with Excellence.</h2>
          <p>
            At Infravio Constructions, we believe every structure begins
            with a vision. We focus on quality construction, thoughtful
            planning and reliable project execution.
          </p>
          <Link to="/about" className="preview-button">
            Read More
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;