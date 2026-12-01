
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      title: 'Residential Construction',
      description:
        'We create comfortable, modern and durable residential spaces designed around your lifestyle.',
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
      features: [
        'Custom Home Construction',
        'Villa & Bungalow Development',
        'Structural Planning & Execution',
        'Quality Material Selection',
        'Interior & Exterior Finishing',
        'On-Time Project Delivery',
      ],
    },
    {
      id: 2,
      title: 'Commercial Construction',
      description:
        'Professional construction solutions for offices, commercial buildings and business spaces.',
      image:
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
      features: [
        'Office Building Construction',
        'Retail & Showroom Development',
        'Commercial Space Planning',
        'Structural & Civil Works',
        'Safety & Quality Management',
        'End-to-End Project Execution',
      ],
    },
    {
      id: 3,
      title: 'Architectural Planning',
      description:
        'Thoughtful planning and design solutions that combine functionality, creativity and quality.',
      image:
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85',
      features: [
        'Concept Development',
        '2D Floor Plan Design',
        '3D Architectural Visualization',
        'Space Optimization',
        'Structural Coordination',
        'Detailed Project Planning',
      ],
    },
    {
      id: 4,
      title: 'Interior & Exterior Design',
      description:
        'Beautiful interior and exterior spaces with attention to detail, finish and aesthetics.',
      image:
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85',
      features: [
        'Residential Interior Design',
        'Commercial Interior Design',
        'Exterior Facade Design',
        'Lighting & Color Planning',
        'Material & Finish Selection',
        'Space Styling & Optimization',
      ],
    },
    {
      id: 5,
      title: 'Renovation & Remodeling',
      description:
        'Transform existing spaces with renovation and remodeling solutions tailored to your needs.',
      image:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
      features: [
        'Home Renovation',
        'Office Remodeling',
        'Structural Repairs & Upgrades',
        'Kitchen & Bathroom Remodeling',
        'Flooring & Painting',
        'Modern Space Transformations',
      ],
    },
    {
      id: 6,
      title: 'Project Management',
      description:
        'Organized project coordination focused on planning, execution, quality and timely delivery.',
      image:
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85',
      features: [
        'Project Planning & Scheduling',
        'Budget & Cost Management',
        'Contractor Coordination',
        'Quality Control & Inspections',
        'Progress Monitoring',
        'Timely Project Completion',
      ],
    },
  ];

  return (
    <section className="services-section section-padding" id="services">
      <div className="container">
        <div className="services-heading">
          <span className="section-tag">WHAT WE DO</span>

          <h2>
            Our Professional <span>Services</span>
          </h2>

          <p>
            From concept to completion, we provide construction
            solutions designed to turn your vision into reality.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />
              </div>

              <div className="service-content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <ul className="service-features">
                  {service.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>

                <a href="#contact" className="service-link">
                  Learn More
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="services-bottom">
          <p>Have a construction project in mind?</p>

          <a href="#contact">
            Let's Discuss Your Project
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;
