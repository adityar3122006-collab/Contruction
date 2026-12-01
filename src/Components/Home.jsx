
import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import './Home.css';

function Home() {
  return (
    <section className="home" id="home">

      <div className="home-overlay"></div>

      <div className="container home-content">

        <p className="home-subtitle">
          WELCOME TO INFRAVIO CONSTRUCTIONS
        </p>

        <h1>
          BUILDING THE FUTURE,
          <span> CREATING VALUE.</span>
        </h1>

        <p className="home-description">
          We deliver innovative construction solutions with a
          commitment to quality, safety and excellence.
        </p>

        <div className="home-buttons">

          <a href="#services" className="btn-primary">
            Explore Services
            <ArrowRight size={18} />
          </a>

          <a href="#contact" className="btn-outline">
            Contact Us
          </a>

        </div>

        <div className="home-features">

          <div>
            <CheckCircle size={18} />
            <span>Quality Construction</span>
          </div>

          <div>
            <CheckCircle size={18} />
            <span>Trusted Solutions</span>
          </div>

          <div>
            <CheckCircle size={18} />
            <span>Professional Team</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Home;
