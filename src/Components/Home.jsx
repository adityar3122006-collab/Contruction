
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  Layers,
  Route,
  ScanLine,
  Grid3X3,
  PaintBucket,
  HardHat,
  Building2,
  Clock3,
  Globe2
} from 'lucide-react';

import './Home.css';

// =================================
// ANIMATED COUNTER COMPONENT
// =================================

function CountUp({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame;
    let startTime = null;

    const animate = (currentTime) => {
      if (startTime === null) {
        startTime = currentTime;
      }

      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth counting animation
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <>{count.toLocaleString('en-IN')}</>;
}

// =================================
// HOME COMPONENT
// =================================

function Home() {

  // Homepage services
  const services = [
    {
      icon: Layers,
      title: 'Trimix Flooring',
      description:
        'Strong and durable industrial concrete flooring with a smooth, quality finish.'
    },
    {
      icon: Route,
      title: 'RCC Road Construction',
      description:
        'Reinforced concrete road construction for dependable strength and performance.'
    },
    {
      icon: ScanLine,
      title: 'Laser Finishing',
      description:
        'Precision concrete surface finishing for smooth and level flooring.'
    },
    {
      icon: Grid3X3,
      title: 'Groove Cutting',
      description:
        'Accurate joint cutting to help control concrete cracks and surface movement.'
    },
    {
      icon: PaintBucket,
      title: 'Epoxy Flooring',
      description:
        'Protective floor coatings designed for a seamless and durable finish.'
    },
    {
      icon: HardHat,
      title: 'VDF Finishing',
      description:
        'Vacuum dewatered concrete flooring for improved strength and surface quality.'
    }
  ];

  // Company statistics
  const statistics = [
    {
      icon: Building2,
      number: 1500,
      label: 'TOTAL PROJECTS'
    },
    {
      icon: HardHat,
      number: 70,
      label: 'STAFF MEMBERS'
    },
    {
      icon: Clock3,
      number: 1450,
      label: 'ON TIME PROJECT'
    },
    {
      icon: Globe2,
      number: 25,
      label: 'CITY EXPERIENCE'
    }
  ];

  // Client logos
  // Save these images inside public/
  const clients = [
    {
      name: 'Vikram Builders',
      image: '/vikram-builders.png'
    },
    {
      name: 'Larsen & Toubro',
      image: '/larsen-toubro.png'
    },
    {
      name: 'Parikh Construction Co.',
      image: '/parikh-construction.png'
    },
    {
      name: 'MRF',
      image: '/mrf.png'
    },
    {
      name: 'PSP Projects Ltd.',
      image: '/psp-projects.png'
    },
    {
      name: 'REECA Infrastructure Pvt. Ltd.',
      image: '/reeca-infrastructure.png'
    }
  ];

  return (
    <>

      {/* =================================
          HERO SECTION WITH BACKGROUND VIDEO
      ================================= */}

      <section className="home" id="home">

        {/* Background Video */}
        <video
          className="home-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/VSK Construction Promo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="home-overlay"></div>

        {/* Hero Content */}
        <div className="container home-content">

          <p className="home-subtitle">
            WELCOME TO VSK CONSTRUCTION
          </p>

          <h1>
            ADVANCED FLOORING
            <span> & CONCRETE SOLUTIONS.</span>
          </h1>

          <p className="home-description">
            Delivering specialised industrial flooring, concrete road
            construction and precision surface finishing solutions.
            We focus on workmanship, durability and professional execution
            for every project.
          </p>

          <div className="home-buttons">

            <a href="#services" className="btn-primary">
              Explore Our Services
              <ArrowRight size={18} />
            </a>

            <Link to="/contact" className="btn-outline">
              Contact Us
            </Link>

          </div>

          <div className="home-features">

            <div>
              <CheckCircle size={18} />
              <span>Industrial Flooring</span>
            </div>

            <div>
              <CheckCircle size={18} />
              <span>Concrete Road Works</span>
            </div>

            <div>
              <CheckCircle size={18} />
              <span>Precision Finishing</span>
            </div>

          </div>

        </div>
      </section>


      {/* =================================
          SHORT ABOUT INTRODUCTION
      ================================= */}

      <section className="home-about section-padding">
        <div className="container home-about-grid">

          <div className="home-about-image">
            <div className="home-about-photo"></div>

            <div className="home-about-image-label">
              <strong>VSK CONSTRUCTIONS</strong>
              <span>QUALITY • INNOVATION • PRECISION</span>
            </div>
          </div>

          <div className="home-about-content">

            <span className="section-tag">ABOUT VSK</span>

            <h2>
              Innovating Construction,
              <span> Delivering Excellence</span>
            </h2>

            <p className="home-about-intro">
              We don't just build structures — we create lasting
              foundations.
            </p>

            <p>
              VSK Constructions specialises in high-performance
              flooring, RCC roads and precision surface finishing.
              Our services include Trimix Flooring, Laser Finishing,
              Epoxy Coatings, Groove Cutting and VDF Finishing.
            </p>

            <p>
              We focus on quality workmanship, practical solutions
              and durable results for industrial and infrastructure
              projects.
            </p>

            <Link to="/about" className="home-section-button">
              Discover VSK Construction
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </section>


      {/* =================================
          COMPANY STATISTICS
      ================================= */}

      <section className="home-statistics">
        <div className="container home-statistics-grid">

          {statistics.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="home-stat-card" key={index}>

                <div className="home-stat-icon">
                  <Icon size={58} strokeWidth={1.5} />
                </div>

                <h2>
                  <CountUp end={item.number} duration={2000} />
                </h2>

                <p>{item.label}</p>

              </div>
            );
          })}

        </div>
      </section>


      {/* =================================
          OUR SERVICES
      ================================= */}

      <section
        className="home-specialties section-padding"
        id="services"
      >
        <div className="container">

          <div className="home-section-heading">

            <span className="section-tag">WHAT WE DO</span>

            <h2>
              Our Specialised
              <span> Construction Services</span>
            </h2>

            <p>
              We provide specialised flooring and concrete
              construction solutions to meet different project needs.
            </p>

          </div>

          <div className="home-specialty-grid">

            {services.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="home-specialty-card" key={index}>

                  <div className="home-specialty-icon">
                    <Icon size={34} strokeWidth={1.7} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <Link to="/services" className="home-card-link">
                    Learn More
                    <ArrowRight size={16} />
                  </Link>

                </div>
              );
            })}

          </div>

          <div className="home-specialty-button">
            <Link to="/services" className="home-section-button">
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>


      {/* =================================
          HAPPY CLIENTS
      ================================= */}

      <section className="home-clients section-padding">
        <div className="container">

          <div className="home-clients-heading">
            <h2>HAPPY CLIENTS</h2>
          </div>

          <div className="home-clients-grid">

            {clients.map((client, index) => (
              <div className="home-client-card" key={index}>

                <img
                  src={client.image}
                  alt={client.name}
                  loading="lazy"
                />

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* =================================
          CONTACT CTA
      ================================= */}

      <section className="home-cta">
        <div className="container home-cta-content">

          <div>

            <span className="section-tag">
              LET'S BUILD TOGETHER
            </span>

            <h2>
              Looking for Reliable Flooring
              <span> & Concrete Solutions?</span>
            </h2>

            <p>
              Get in touch with VSK Constructions to discuss
              your project requirements.
            </p>

          </div>

          <Link to="/contact" className="home-cta-button">
            Get In Touch
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </>
  );
}

export default Home;
