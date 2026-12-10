
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle } from 'lucide-react';
import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      title: 'Trimix Flooring',
      subtitle: 'Strong. Smooth. Durable.',
      description:
        'We provide high-quality Trimix flooring solutions for industrial and commercial spaces. Our process helps create strong, level and durable concrete floors suitable for demanding operations.',
      image:
        '/Trimix.png',
      features: [
        'Industrial Concrete Flooring',
        'Power Floated Surface Finish',
        'Vacuum Dewatering Process',
        'Improved Floor Strength',
        'Smooth and Level Surfaces',
        'Durable Floor Finishing',
      ],
    },
    {
      id: 2,
      title: 'RCC Road Construction',
      subtitle: 'Built for Long-Term Performance.',
      description:
        'We specialize in RCC road construction, delivering reinforced concrete road surfaces designed to handle regular traffic and heavy-duty usage with reliable construction practices.',
      image:
        '/RCC.png',
      features: [
        'Reinforced Concrete Roads',
        'Industrial Road Construction',
        'Concrete Surface Preparation',
        'Reinforcement and Concreting',
        'Quality Concrete Finishing',
        'Durable Road Surfaces',
      ],
    },
    {
      id: 3,
      title: 'Laser Finishing',
      subtitle: 'Precision in Every Surface.',
      description:
        'Our laser finishing solutions help achieve accurate floor levels and smooth concrete surfaces using advanced laser-guided equipment for industrial flooring applications.',
      image:
        '/Laser.png',
      features: [
        'Laser-Guided Floor Levelling',
        'Precision Surface Finishing',
        'Accurate Floor Levels',
        'Large Area Concrete Finishing',
        'Consistent Surface Quality',
        'Industrial Flooring Applications',
      ],
    },
    {
      id: 4,
      title: 'Groove Cutting',
      subtitle: 'Accuracy That Makes a Difference.',
      description:
        'We offer professional groove cutting services for concrete floors and roads. Properly planned cutting helps create joints that accommodate concrete movement and help control random cracking.',
      image:
        '/Groove.png',
      features: [
        'Concrete Groove Cutting',
        'Floor Joint Cutting',
        'Road Joint Cutting',
        'Accurate Cutting Alignment',
        'Controlled Cutting Depth',
        'Industrial Surface Applications',
      ],
    },
    {
      id: 5,
      title: 'Epoxy Flooring',
      subtitle: 'Protection with a Premium Finish.',
      description:
        'We provide epoxy flooring solutions for commercial and industrial environments. Epoxy coatings create seamless surfaces with a clean appearance and protection suited to the selected application.',
      image:
        '/Epoxy.png',
      features: [
        'Industrial Epoxy Flooring',
        'Commercial Floor Coatings',
        'Surface Preparation',
        'Seamless Floor Finishes',
        'Decorative Epoxy Options',
        'Protective Floor Coatings',
      ],
    },
    {
      id: 6,
      title: 'VDF Flooring',
      subtitle: 'Engineered for Strength and Durability.',
      description:
        'We undertake VDF flooring work using the vacuum dewatering process to reduce excess water from freshly laid concrete and help achieve dense, durable industrial floor surfaces.',
      image:
        '/VDF.png',
      features: [
        'Vacuum Dewatered Flooring',
        'Industrial Concrete Floors',
        'Concrete Surface Preparation',
        'Dense Concrete Finishing',
        'Durable Floor Construction',
        'Quality Surface Treatment',
      ],
    },
  ];

  return (
    <>
      {/* SERVICES HERO */}
      <section className="services-hero">
        <div className="services-hero-overlay"></div>

        <div className="container services-hero-content">
          <span>WHAT WE DO</span>

          <h1>
            Our <span>Services</span>
          </h1>

          <p>
            Specialized flooring, road construction and concrete
            finishing solutions built around quality, precision
            and performance.
          </p>

          <a href="#services" className="services-hero-button">
            Explore Our Services
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* SERVICES INTRODUCTION AND CARDS */}
      <section className="services-section section-padding" id="services">
        <div className="container">

          <div className="services-heading">
            <span className="section-tag">OUR EXPERTISE</span>

            <h2>
              Specialized Construction <span>Solutions</span>
            </h2>

            <p>
              At VSK Construction, we focus on delivering dependable
              concrete flooring, road construction and surface
              finishing solutions. Our services are designed to meet
              the practical requirements of industrial and commercial
              projects.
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

                  <span className="service-number">
                    0{service.id}
                  </span>
                </div>

                <div className="service-content">

                  <span className="service-subtitle">
                    {service.subtitle}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <ul className="service-features">
                    {service.features.map((feature, index) => (
                      <li key={index}>
                        <CheckCircle size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact" className="service-link">
                    Enquire Now
                    <ArrowUpRight size={17} />
                  </Link>

                </div>
              </div>
            ))}
          </div>

          {/* BOTTOM CTA */}
          <div className="services-bottom">
            <div>
              <span>LET'S BUILD SOMETHING STRONG</span>
              <p>
                Have a flooring or construction project in mind?
              </p>
            </div>

            <Link to="/contact">
              Discuss Your Project
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}

export default Services;
