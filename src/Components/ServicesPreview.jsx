import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Home, Paintbrush, ClipboardList } from 'lucide-react';
import './ServicesPreview.css';

const services = [
  {
    icon: <Home size={30} />,
    title: 'Residential Construction',
    description: 'Thoughtfully planned homes built with quality and care.'
  },
  {
    icon: <Building2 size={30} />,
    title: 'Commercial Construction',
    description: 'Functional commercial spaces designed for business growth.'
  },
  {
    icon: <Paintbrush size={30} />,
    title: 'Design & Planning',
    description: 'Creative architectural planning and design solutions.'
  },
  {
    icon: <ClipboardList size={30} />,
    title: 'Project Management',
    description: 'Organized project execution from start to completion.'
  }
];

function ServicesPreview() {
  return (
    <section className="services-preview section-padding">
      <div className="container">
        <div className="services-preview-heading">
          <span className="section-tag">WHAT WE DO</span>
          <h2>Our Core Services</h2>
          <p>
            Comprehensive construction solutions to bring your vision to life.
          </p>
        </div>

        <div className="services-preview-grid">
          {services.map((service, index) => (
            <div className="service-preview-card" key={index}>
              <div className="service-preview-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>

        <div className="services-preview-action">
          <Link to="/services" className="preview-button">
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ServicesPreview;