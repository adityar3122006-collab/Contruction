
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
  X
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      detail: '+91 7874152686',
      subtext: 'Speak with our team',
      link: 'tel:+917874152686'
    },
    {
      icon: Phone,
      title: 'Call Us',
      detail: '+91 9979206812',
      subtext: 'Connect with VSK Construction',
      link: 'tel:+919979206812'
    },
    {
      icon: Mail,
      title: 'Email Us',
      detail: 'vskconstruction32@gmail.com',
      subtext: 'Send us your enquiry',
      link: 'mailto:vskconstruction32@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Our Location',
      detail: 'Vitthalnagar - Ranoli',
      subtext: 'Vadodara, Gujarat, India',
      link: '#office'
    }
  ];

  const services = [
    'Trimix Flooring',
    'RCC Road Construction',
    'Laser Finishing',
    'Groove Cutting',
    'Epoxy Flooring',
    'VDF Flooring',
    'Other'
  ];

  const faqs = [
    {
      question: 'What construction services does VSK Construction offer?',
      answer:
        'VSK Construction specializes in Trimix Flooring, RCC Road Construction, Laser Finishing, Groove Cutting, Epoxy Flooring and VDF Finishing.'
    },
    {
      question: 'How can I request a project quotation?',
      answer:
        'You can contact our team by phone or email, or submit your project requirements through the enquiry form on this page.'
    },
    {
      question: 'Do you provide industrial flooring solutions?',
      answer:
        'Yes. Our specialized flooring solutions include Trimix Flooring, Epoxy Flooring and VDF Finishing for suitable industrial and commercial applications.'
    },
    {
      question: 'Can I discuss a custom flooring or road project?',
      answer:
        'Yes. Contact our team with your project location, requirements and approximate project scope so we can discuss the next steps.'
    },
    {
      question: 'How can I get in touch with VSK Construction?',
      answer:
        'You can call us at +91 7874152686 or +91 9979206812, or email vskconstruction32@gmail.com.'
    }
  ];

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Submit contact form to PHP backend and save in MySQL
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch(
        'http://localhost/vsk-backend/contact.php',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            full_name: formData.name,
            email: formData.email,
            phone: formData.phone,
            service: formData.service,
            subject: formData.subject,
            message: formData.message
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to submit your enquiry.'
        );
      }

      // Clear form after successful database insertion
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        subject: '',
        message: ''
      });

      // Show success popup
      setShowPopup(true);

    } catch (error) {
      console.error('Contact form error:', error);

      setSubmitError(
        error.message || 'Something went wrong. Please try again.'
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  // Open WhatsApp with enquiry details
  const handleWhatsApp = () => {
    // Check that all form fields are filled
    const requiredFields = [
      formData.name,
      formData.email,
      formData.phone,
      formData.service,
      formData.subject,
      formData.message
    ];

    if (requiredFields.some((field) => !field.trim())) {
      alert('Please fill in all contact form fields before sending your WhatsApp enquiry.');
      return;
    }

    // VSK Construction WhatsApp number
    const whatsappNumber = '919016114570';

    // Prepare WhatsApp message
    const whatsappMessage = `
Hello VSK Construction,

I would like to make an enquiry.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service Required: ${formData.service}
Subject: ${formData.subject}

Message:
${formData.message}

Thank you.
    `;

    // Encode message for WhatsApp URL
    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Open WhatsApp in a new tab
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="contact-page">

      {/* Hero Section */}

      <div className="contact-hero">
        <div className="container contact-hero-content">
          <span className="section-tag">
            CONTACT VSK CONSTRUCTION
          </span>

          <h1>
            Let's Build Something
            <span> Strong Together</span>
          </h1>

          <p>
            Looking for reliable flooring, road construction or
            concrete finishing solutions? Get in touch with VSK
            Construction and let's discuss your project requirements.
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
              Let's Start a <span>Conversation</span>
            </h2>

            <p>
              Have a project in mind? Connect with our team through
              your preferred contact method.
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
              Every successful project starts with understanding
              your requirements. Share your project details with
              VSK Construction and let's discuss the right solution.
            </p>

            <div className="contact-form-benefits">
              <div>
                <CheckCircle size={20} />
                <span>Specialized construction solutions</span>
              </div>

              <div>
                <CheckCircle size={20} />
                <span>Project-specific discussions</span>
              </div>

              <div>
                <CheckCircle size={20} />
                <span>Quality-focused workmanship</span>
              </div>
            </div>

            <div className="contact-side-note">
              <MessageCircle size={25} />

              <div>
                <strong>Need assistance?</strong>
                <p>
                  Contact our team to discuss your requirements.
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-box">
            <h3>Send Us an Enquiry</h3>
            <p>Fill in your project details below.</p>

            <form onSubmit={handleSubmit}>

              <div className="contact-input-row">
                <div className="contact-input-group">
                  <label htmlFor="contact-name">
                    Full Name *
                  </label>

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
                  <label htmlFor="contact-email">
                    Email Address *
                  </label>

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
                  <label htmlFor="contact-phone">
                    Phone Number *
                  </label>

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
                  <label htmlFor="contact-service">
                    Service Required *
                  </label>

                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>

                    {services.map((service) => (
                      <option value={service} key={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-subject">
                  Subject *
                </label>

                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="Enter enquiry subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-message">
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us about your project requirements..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* Existing PHP Submit Button */}

              <button
                type="submit"
                className="contact-submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}

                {!isSubmitting && <Send size={17} />}
              </button>

              {/* New WhatsApp Button */}

              <button
                type="button"
                className="whatsapp-button"
                onClick={handleWhatsApp}
              >
                <MessageCircle size={18} />
                Send Enquiry on WhatsApp
              </button>

              {submitError && (
                <p
                  role="alert"
                  style={{
                    color: 'red',
                    marginTop: '12px'
                  }}
                >
                  {submitError}
                </p>
              )}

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
              Let's Build It
              Together.
            </h2>

            <p>
              From industrial flooring to RCC road construction,
              connect with VSK Construction for your next project.
            </p>
          </div>

          <a
            href="#contact-form"
            className="contact-project-button"
          >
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
            Learn more about our construction and flooring services.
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
              Find <span>VSK Construction</span>
            </h2>

            <p>
              Get in touch with our team at our location in
              Vadodara, Gujarat.
            </p>

            <div className="contact-location-detail">
              <MapPin size={24} />

              <div>
                <strong>VSK Construction</strong>
                <p>
                  Vitthalnagar - Ranoli, Vadodara, Gujarat, India
                </p>
              </div>
            </div>

            <div className="contact-location-detail">
              <Phone size={24} />

              <div>
                <strong>Contact Numbers</strong>
                <p>+91 7874152686</p>
                <p>+91 9979206812</p>
              </div>
            </div>

            <div className="contact-location-detail">
              <Mail size={24} />

              <div>
                <strong>Email Address</strong>
                <p>vskconstruction32@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="contact-map-placeholder">
            <MapPin size={55} />

            <h3>Vitthalnagar - Ranoli</h3>
            <p>Vadodara, Gujarat, India</p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Vitthalnagar+Ranoli+Vadodara+Gujarat"
              target="_blank"
              rel="noreferrer"
            >
              View on Google Maps
              <ArrowRight size={16} />
            </a>
          </div>

        </div>
      </div>

      {/* Enquiry Success Popup */}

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
              Enquiry Submitted Successfully!
            </h2>

            <p>
              Thank you for contacting VSK Construction.
              Your enquiry has been successfully saved.
              Our team will get in touch with you soon.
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
