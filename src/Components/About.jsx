import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  Award,
  Handshake,
  ShieldCheck,
  Users,
  Clock,
  Layers,
  Route,
  ScanLine,
  Grid3X3,
  PaintBucket,
  HardHat
} from 'lucide-react';

import './About.css';

function About() {
  const reasons = [
    {
      icon: Award,
      title: 'Unmatched Expertise',
      description:
        'Our team of skilled engineers and technicians brings years of hands-on experience in construction and flooring solutions.'
    },
    {
      icon: ShieldCheck,
      title: 'Superior Quality & Durability',
      description:
        'We use advanced technology and quality materials to create strong, smooth and long-lasting surfaces.'
    },
    {
      icon: Clock,
      title: 'On-Time Project Completion',
      description:
        'We value your time and focus on efficient project execution without compromising on quality.'
    },
    {
      icon: Users,
      title: 'Client-Centric Approach',
      description:
        'We work closely with clients to understand their needs and deliver solutions suited to their project requirements.'
    }
  ];

  const specialties = [
    {
      icon: Layers,
      title: 'Trimix Work',
      description:
        'Trimix Work is a durable concrete flooring method using vacuum dewatering for strength, smoothness and low maintenance.'
    },
    {
      icon: Route,
      title: 'RCC Road with Material',
      description:
        'RCC roads use reinforced concrete to provide strong, durable surfaces with high load capacity and low maintenance.'
    },
    {
      icon: ScanLine,
      title: 'Laser Finishing',
      description:
        'Laser finishing provides precise, smooth and high-quality surface treatment for durability, accuracy and appearance.'
    },
    {
      icon: Grid3X3,
      title: 'Groove Cutting',
      description:
        'Groove cutting creates controlled joints to help prevent cracks, accommodate movement and improve surface durability.'
    },
    {
      icon: PaintBucket,
      title: 'Floor Epoxy',
      description:
        'Floor epoxy coating provides a seamless, glossy finish and protects surfaces from stains, chemicals and everyday wear.'
    },
    {
      icon: HardHat,
      title: 'VDF Finishing',
      description:
        'VDF finishing enhances concrete floor strength, durability and smoothness while reducing water permeability.'
    }
  ];

  const commitments = [
    {
      icon: Handshake,
      title: 'Customer Service',
      description:
        'Your satisfaction is our priority. From project consultation to final execution, we value clear communication and a smooth project experience.'
    },
    {
      icon: ShieldCheck,
      title: 'Integrity & Transparency',
      description:
        'We believe in honest business practices, fair pricing and delivering what we promise, with transparency throughout the project.'
    }
  ];

  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <h1 className="sr-only">About VSK Construction</h1>

        {/* About Us */}

        <div className="about-wrapper">
          <div className="about-image-area">
            <div className="about-main-image"></div>

            <div className="about-image-label">
              <span>VSK CONSTRUCTIONS</span>
              <p>INDUSTRIAL FLOORING & CONCRETE SOLUTIONS</p>
            </div>

            <div className="about-experience">
              <strong>VSK</strong>
              <span>QUALITY & EXCELLENCE</span>
            </div>
          </div>

          <div className="about-content">
            <span className="section-tag">ABOUT US</span>

            <h2>
              Innovating Construction,
              <span> Delivering Excellence</span>
            </h2>

            <p className="about-intro">
              We don't just build structures — we create lasting
              foundations.
            </p>

            <p className="about-description">
              With expertise in high-performance flooring, roads
              and surface finishing, VSK Constructions specialises
              in Trimix Flooring, RCC Roads, Laser Finishing,
              Epoxy Coatings, Groove Cutting and VDF Finishing.
            </p>

            <p className="about-description">
              We take pride in our commitment to quality,
              innovation and precision, ensuring that our work
              focuses on durability and reliable performance.
              Whether it is a heavy-duty industrial floor,
              a high-traffic RCC road or an epoxy finish,
              we aim to deliver solutions built to last.
            </p>

            <div className="about-highlights">
              {[
                'High-performance industrial flooring',
                'RCC road construction',
                'Advanced surface finishing',
                'Specialised concrete solutions'
              ].map((item, index) => (
                <div className="about-highlight" key={index}>
                  <CheckCircle size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link to="/services" className="about-button">
              Explore Our Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Why Choose Us */}

        <div className="about-strengths">
          <div className="about-strengths-heading">
            <span className="section-tag">WHY CHOOSE US?</span>

            <h2>
              Why Choose
              <span> VSK Constructions?</span>
            </h2>

            <p>
              We focus on expertise, quality, timely execution
              and customer satisfaction in every project.
            </p>
          </div>

          <div className="about-strengths-grid">
            {reasons.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="about-strength-card" key={index}>
                  <div className="about-strength-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Customer Service and Integrity */}

        <div className="about-details">
          {commitments.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="about-detail-card" key={index}>
                <div className="about-detail-number">
                  <Icon size={30} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Our Specialties */}

        <div className="about-who-we-are">
          <div className="about-who-heading">
            <span className="section-tag">OUR SPECIALTIES</span>

            <h2>
              We Are Specialists
              <span> In Flooring & Concrete Work</span>
            </h2>
          </div>

          <div className="about-who-content">
            <p>
              VSK Constructions provides specialised flooring,
              RCC road and concrete surface-finishing solutions
              for different project requirements.
            </p>

            <p>
              Explore our core services and discover the
              construction solutions we offer.
            </p>
          </div>
        </div>

      </div>

      {/* Specialised Services Grid */}

      <div className="about-metrics">
        <div className="container">
          <div className="about-strengths-heading">
            <span className="section-tag">WHAT WE DO</span>

            <h2>
              Our Specialised
              <span> Services</span>
            </h2>
          </div>

          <div className="about-metrics-grid">
            {specialties.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="about-metric-card" key={index}>
                  <div className="about-metric-icon">
                    <Icon size={42} strokeWidth={1.7} />
                  </div>

                  <h3 className="about-metric-number">
                    {item.title}
                  </h3>

                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>

          <div className="about-services-cta">
            <Link to="/services" className="about-button">
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
}

export default About;