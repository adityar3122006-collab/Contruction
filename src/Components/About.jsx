import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
  House,
  HardHat,
  Clock,
  Globe,
  Target,
  Lightbulb,
  ShieldCheck,
  Users,
  Ruler,
  Handshake
} from 'lucide-react';

import './About.css';

// Animated number counter
function AnimatedNumber({ target }) {
  const [count, setCount] = useState(0);
  const numberRef = useRef(null);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;

    let frameId;
    let startTime = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1800;

          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;

            const progress = Math.min(
              (timestamp - startTime) / duration,
              1
            );

            setCount(Math.floor(progress * target));

            if (progress < 1) {
              frameId = requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          frameId = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [target]);

  return (
    <strong ref={numberRef}>
      {count.toLocaleString('en-US')}
    </strong>
  );
}

function About() {
  const highlights = [
    'Quality-focused construction solutions',
    'Professional and skilled team',
    'Modern planning and execution',
    'Commitment to client satisfaction'
  ];

  const companyDetails = [
    {
      title: 'Our Mission',
      description:
        'To deliver dependable construction solutions through quality workmanship, responsible planning and a commitment to our clients.'
    },
    {
      title: 'Our Vision',
      description:
        'To create lasting spaces that inspire confidence, support growth and contribute positively to the communities around us.'
    },
    {
      title: 'Our Approach',
      description:
        'We bring together thoughtful design, organized execution and attention to detail at every stage of a project.'
    }
  ];

  const strengths = [
    {
      icon: ShieldCheck,
      title: 'Quality & Reliability',
      description:
        'We believe quality is the foundation of every successful project. Our focus is on dependable solutions and careful attention to detail.'
    },
    {
      icon: Users,
      title: 'Client-Centered Service',
      description:
        'Every project starts with understanding the client’s requirements, expectations and vision.'
    },
    {
      icon: Ruler,
      title: 'Planning & Precision',
      description:
        'Thoughtful planning and organized execution help create functional spaces and smoother project experiences.'
    },
    {
      icon: Handshake,
      title: 'Trust & Transparency',
      description:
        'We value clear communication, responsible decisions and professional relationships throughout every project.'
    }
  ];

  const commitments = [
    'Understanding your project requirements',
    'Planning with care and attention to detail',
    'Maintaining a focus on quality workmanship',
    'Communicating clearly throughout the process'
  ];

  const metrics = [
    {
      icon: House,
      number: 1500,
      label: 'TOTAL PROJECTS'
    },
    {
      icon: HardHat,
      number: 70,
      label: 'STAFF MEMBERS'
    },
    {
      icon: Clock,
      number: 1450,
      label: 'ON TIME PROJECTS'
    },
    {
      icon: Globe,
      number: 25,
      label: 'CITY EXPERIENCE'
    }
  ];

  return (
    <section className="about-section section-padding" id="about">
      <div className="container">

        {/* About Introduction */}

        <div className="about-wrapper">

          <div className="about-image-area">
            <div className="about-main-image"></div>

            <div className="about-image-label">
              <span>INFRAVIO</span>
              <p>BUILDING WITH PURPOSE</p>
            </div>

            <div className="about-experience">
              <strong>01</strong>
              <span>OUR COMMITMENT</span>
            </div>
          </div>

          <div className="about-content">

            <span className="section-tag">
              ABOUT OUR COMPANY
            </span>

            <h2>
              Building Trust Through
              <span> Quality & Excellence</span>
            </h2>

            <p className="about-intro">
              Welcome to Infravio Constructions, where thoughtful
              planning, quality workmanship and innovative
              construction solutions come together.
            </p>

            <p className="about-description">
              We believe every successful project begins with a
              clear vision and a strong foundation. Our focus is
              on creating functional, durable and inspiring spaces
              through professional project planning, responsible
              execution and attention to every detail.
            </p>

            <p className="about-description">
              From understanding your requirements to planning
              and execution, we aim to make the construction
              journey organized, transparent and focused on
              delivering meaningful results.
            </p>

            <div className="about-highlights">
              {highlights.map((item, index) => (
                <div className="about-highlight" key={index}>
                  <CheckCircle size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a href="#services" className="about-button">
              Explore Our Services
              <ArrowRight size={18} />
            </a>

          </div>
        </div>

        {/* Who We Are */}

        <div className="about-who-we-are">
          <div className="about-who-heading">
            <span className="section-tag">WHO WE ARE</span>
            <h2>
              Creating Spaces With
              <span> Purpose & Passion</span>
            </h2>
          </div>

          <div className="about-who-content">
            <p>
              Infravio Constructions is a construction-focused
              brand built around the belief that great spaces
              begin with great planning. We bring together
              creativity, technical thinking and a practical
              approach to construction.
            </p>

            <p>
              Whether it is a residential space, a commercial
              development or a renovation project, our goal is
              to understand the purpose behind every project
              and work towards a solution that balances
              functionality, durability and design.
            </p>
          </div>
        </div>

        {/* Mission, Vision and Approach */}

        <div className="about-details">
          {companyDetails.map((item, index) => (
            <div className="about-detail-card" key={index}>
              <span className="about-detail-number">
                0{index + 1}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>

        {/* Why Choose Infravio */}

        <div className="about-strengths">
          <div className="about-strengths-heading">
            <span className="section-tag">WHY INFRAVIO</span>
            <h2>
              What Makes Us <span>Different</span>
            </h2>
            <p>
              Our working principles are built around quality,
              planning, communication and long-term value.
            </p>
          </div>

          <div className="about-strengths-grid">
            {strengths.map((item, index) => {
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

        {/* Our Commitment */}

        <div className="about-commitment">
          <div className="about-commitment-content">
            <span className="section-tag">OUR COMMITMENT</span>

            <h2>
              Your Vision. Our
              <span> Commitment.</span>
            </h2>

            <p>
              We understand that every construction project
              represents an important investment. That is why
              we emphasize careful planning, responsible
              execution and a professional approach from
              beginning to end.
            </p>

            <div className="about-commitment-list">
              {commitments.map((item, index) => (
                <div className="about-highlight" key={index}>
                  <CheckCircle size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-commitment-visual">
            <div className="about-commitment-icon">
              <Target size={58} strokeWidth={1.5} />
            </div>
            <h3>Built Around Your Vision</h3>
            <p>
              Thoughtful solutions. Meaningful spaces.
              A commitment to quality.
            </p>
          </div>
        </div>

      </div>

      {/* Animated Company Statistics */}

      <div className="about-metrics">
        <div className="container about-metrics-grid">

          {metrics.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="about-metric-card" key={index}>
                <div className="about-metric-icon">
                  <Icon size={65} strokeWidth={1.4} />
                </div>

                <div className="about-metric-number">
                  <AnimatedNumber target={item.number} />
                </div>

                <p>{item.label}</p>
              </div>
            );
          })}

        </div>
      </div>

    </section>
  );
}

export default About;