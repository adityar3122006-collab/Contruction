import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle,
  Send,
  Building2,
  ChevronDown,
  MessageCircle,
  X,
  Target,
  HardHat
} from 'lucide-react';

import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    subject: '',
    message: ''
  });

  const [showPopup, setShowPopup] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      detail: '+91 98765 43210',
      subtext: 'Speak with our team',
      link: 'tel:+919876543210'
    },
    {
      icon: Mail,
      title: 'Email Us',
      detail: 'info@infravioconstructions.com',
      subtext: 'Send us your enquiry',
      link: 'mailto:info@infravioconstructions.com'
    },
    {
      icon: MapPin,
      title: 'Visit Our Office',
      detail: 'Business Centre',
      subtext: 'Ahmedabad, Gujarat, India',
      link: '#office'
    },
    {
      icon: Clock,
      title: 'Working Hours',
      detail: 'Mon - Sat',
      subtext: '9:00 AM - 6:00 PM',
      link: '#contact-form'
    }
  ];

  const faqs = [
    {
      question: 'What construction services do you offer?',
      answer:
        'Our project portfolio covers residential construction, commercial construction, architectural planning, interior and exterior design, renovation and project management.'
    },
    {
      question: 'How can I request a project quotation?',
      answer:
        'You can submit your project details through our contact form. Share your requirements, project type and preferred contact details to begin a consultation.'
    },
    {
      question: 'Can I discuss a custom construction project?',
      answer:
        'Yes. You can contact our team to discuss your project ideas, requirements, design preferences and expected scope of work.'
    },
    {
      question: 'Do you provide project planning assistance?',
      answer:
        'Our proposed services include project planning and coordination to help organize the different stages of a construction project.'
    },
    {
      question: 'How can I get in touch with your team?',
      answer:
        'You can use the contact form, call our demo phone number or send an email using the contact details displayed on this page.'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setShowPopup(true);

    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section className="contact-page">

      {/* Hero Section */}

      <div className="contact-hero">
        <div className="container contact-hero-content">
          <span className="section-tag">CONTACT INFRAVIO</span>

          <h1>
            Let's Build Something
            <span> Great Together</span>
          </h1>

          <p>
            Have a construction project in mind? We would love
            to hear your ideas. Connect with us and let's take
            the first step towards creating something meaningful.
          </p>

          <a href="#contact-form" className="contact-hero-button">
            Get In Touch
            <ArrowRight size={18} />
          </a>
        </div>
      </div>

      {/* Contact Information */}

      <div className="container">
        <div className="contact-info-section">

          <div className="contact-section-heading">
            <span className="section-tag">REACH OUT TO US</span>
            <h2>
              We're Here to <span>Help You</span>
            </h2>
            <p>
              Choose your preferred way to connect with our team.
            </p>
          </div>

          <div className="contact-info-grid">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;

              return (
                <a
                  href={item.link}
                  className="contact-info-card"
                  key={index}
                >
                  <div className="contact-info-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{item.title}</h3>
                  <strong>{item.detail}</strong>
                  <p>{item.subtext}</p>
                </a>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}

        <div className="contact-form-section" id="contact-form">

          <div className="contact-form-info">
            <span className="section-tag">LET'S CONNECT</span>

            <h2>
              Tell Us About
              <span> Your Project</span>
            </h2>

            <p>
              Every great project begins with a conversation.
              Share your ideas, requirements or questions with us.
              Our demo contact form is ready for your enquiry.
            </p>

            <div className="contact-form-benefits">
              <div>
                <CheckCircle size={20} />
                <span>Personalized project discussion</span>
              </div>

              <div>
                <CheckCircle size={20} />
                <span>Professional guidance</span>
              </div>

              <div>
                <CheckCircle size={20} />
                <span>Solutions based on your requirements</span>
              </div>
            </div>

            <div className="contact-side-note">
              <MessageCircle size={25} />
              <div>
                <strong>Have a question?</strong>
                <p>We're always happy to hear from you.</p>
              </div>
            </div>
          </div>

          <div className="contact-form-box">
            <h3>Send Us a Message</h3>
            <p>Fill in the details below to get started.</p>

            <form onSubmit={handleSubmit}>

              <div className="contact-input-row">
                <div className="contact-input-group">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-input-row">
                <div className="contact-input-group">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-service">Service Required *</label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="Residential Construction">
                      Residential Construction
                    </option>
                    <option value="Commercial Construction">
                      Commercial Construction
                    </option>
                    <option value="Architectural Planning">
                      Architectural Planning
                    </option>
                    <option value="Interior & Exterior Design">
                      Interior & Exterior Design
                    </option>
                    <option value="Renovation & Remodeling">
                      Renovation & Remodeling
                    </option>
                    <option value="Project Management">
                      Project Management
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-subject">Subject *</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="Enter message subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us about your project..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit-button">
                Send Message
                <Send size={17} />
              </button>

              <small className="contact-demo-note">
                Demo form: messages are not sent to an email inbox.
              </small>

            </form>
          </div>
        </div>
      </div>

      {/* Project Consultation Banner */}

      <div className="contact-project-section">
        <div className="container contact-project-wrapper">

          <div className="contact-project-icon">
            <Building2 size={48} />
          </div>

          <div className="contact-project-content">
            <span>HAVE A PROJECT IN MIND?</span>
            <h2>
              Let's Turn Your Vision
              Into Reality.
            </h2>
            <p>
              From initial ideas to thoughtful planning,
              let's start a conversation about your next project.
            </p>
          </div>

          <a href="#contact-form" className="contact-project-button">
            Discuss Your Project
            <ArrowRight size={18} />
          </a>

        </div>
      </div>

      {/* FAQ Section */}

      <div className="container contact-faq-section">

        <div className="contact-section-heading">
          <span className="section-tag">GOT QUESTIONS?</span>
          <h2>
            Frequently Asked <span>Questions</span>
          </h2>
          <p>
            Find answers to some common questions about our services.
          </p>
        </div>

        <div className="contact-faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`contact-faq-item ${
                openFaq === index ? 'active' : ''
              }`}
              key={index}
            >
              <button
                type="button"
                className="contact-faq-question"
                onClick={() =>
                  setOpenFaq(openFaq === index ? -1 : index)
                }
                aria-expanded={openFaq === index}
              >
                <span>{faq.question}</span>
                <ChevronDown size={20} />
              </button>

              {openFaq === index && (
                <div className="contact-faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Office Location */}

      <div className="contact-location-section" id="office">
        <div className="container contact-location-wrapper">

          <div className="contact-location-content">
            <span className="section-tag">OUR LOCATION</span>

            <h2>
              Find Our <span>Office</span>
            </h2>

            <p>
              We welcome the opportunity to connect with you.
              Our demo office location is listed below.
            </p>

            <div className="contact-location-detail">
              <MapPin size={24} />
              <div>
                <strong>Infravio Constructions</strong>
                <p>
                  Business Centre,
                  Ahmedabad, Gujarat, India
                </p>
              </div>
            </div>

            <div className="contact-location-detail">
              <Clock size={24} />
              <div>
                <strong>Office Hours</strong>
                <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>

          <div className="contact-map-placeholder">
            <MapPin size={55} />
            <h3>Ahmedabad, Gujarat</h3>
            <p>Demo office location</p>
            <span>Location shown for demonstration only</span>
          </div>

        </div>
      </div>

      {/* Success Popup */}

      {showPopup && (
        <div
          className="contact-popup-overlay"
          onClick={() => setShowPopup(false)}
        >
          <div
            className="contact-success-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-success-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="contact-popup-close"
              onClick={() => setShowPopup(false)}
              aria-label="Close popup"
            >
              <X size={21} />
            </button>

            <div className="contact-success-icon">
              <CheckCircle size={55} />
            </div>

            <h2 id="contact-success-title">
              Message Sent Successfully!
            </h2>

            <p>
              Thank you for contacting Infravio Constructions.
              We appreciate your interest and look forward
              to connecting with you.
            </p>

            <button
              type="button"
              className="contact-popup-button"
              onClick={() => setShowPopup(false)}
            >
              Okay, Thank You
            </button>
          </div>
        </div>
      )}

    </section>
  );
}

export default Contact;