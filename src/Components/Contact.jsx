
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
  Phone, Mail, MapPin, ArrowRight, CheckCircle, Send,
  Building2, ChevronDown, MessageCircle, X, Lock
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const navigate = useNavigate();

  const services = [
    "Trimix Flooring",
    "RCC Road Construction",
    "Laser Finishing",
    "Groove Cutting",
    "Epoxy Flooring",
    "VDF Flooring",
    "Other"
  ];

  const initialFormData = {
    name: "",
    email: "",
    phone: "",
    service: "",
    subject: "",
    message: ""
  };

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isCustomerLoggedIn, setIsCustomerLoggedIn] = useState(false);
  const [checkingLogin, setCheckingLogin] = useState(true);

  useEffect(() => {
    const checkCustomerLogin = async () => {
      try {
        const response = await fetch(
          "http://localhost/vsk-backend/check_user_session.php",
          {
            method: "GET",
            credentials: "include"
          }
        );

        const data = await response.json();

        setIsCustomerLoggedIn(
          response.ok && data.success && data.logged_in
        );

        if (response.ok && data.success && data.logged_in && data.user) {
          setFormData((previous) => ({
            ...previous,
            name: data.user.full_name || "",
            email: data.user.email || "",
            phone: data.user.phone || ""
          }));
        }
      } catch (error) {
        console.error("Customer login check error:", error);
        setIsCustomerLoggedIn(false);
      } finally {
        setCheckingLogin(false);
      }
    };

    checkCustomerLogin();
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      detail: "+91 7874152686",
      subtext: "Speak with our team",
      link: "tel:+917874152686"
    },
    {
      icon: Phone,
      title: "Call Us",
      detail: "+91 9979206812",
      subtext: "Connect with VSK Construction",
      link: "tel:+919979206812"
    },
    {
      icon: Mail,
      title: "Email Us",
      detail: "vskconstruction32@gmail.com",
      subtext: "Send us your enquiry",
      link: "mailto:vskconstruction32@gmail.com"
    },
    {
      icon: MapPin,
      title: "Our Location",
      detail: "Vitthalnagar - Ranoli",
      subtext: "Vadodara, Gujarat, India",
      link: "#office"
    }
  ];

  const faqs = [
    {
      question: "What construction services does VSK Construction offer?",
      answer:
        "VSK Construction specializes in Trimix Flooring, RCC Road Construction, Laser Finishing, Groove Cutting, Epoxy Flooring and VDF Finishing."
    },
    {
      question: "How can I request a project quotation?",
      answer:
        "You can contact our team by phone or email, or submit your project requirements through the enquiry form on this page."
    },
    {
      question: "Do you provide industrial flooring solutions?",
      answer:
        "Yes. Our specialized flooring solutions include Trimix Flooring, Epoxy Flooring and VDF Finishing for suitable industrial and commercial applications."
    },
    {
      question: "Can I discuss a custom flooring or road project?",
      answer:
        "Yes. Contact our team with your project location, requirements and approximate project scope so we can discuss the next steps."
    },
    {
      question: "How can I get in touch with VSK Construction?",
      answer:
        "You can call us at +91 7874152686 or +91 9979206812, or email vskconstruction32@gmail.com."
    }
  ];

  const validateField = (name, value) => {
    const trimmedValue = value.trim();

    switch (name) {
      case "name":
        if (!trimmedValue) return "Please enter your full name.";
        if (trimmedValue.length < 2) return "Name must contain at least 2 characters.";
        if (trimmedValue.length > 80) return "Name cannot exceed 80 characters.";
        if (!/^[\p{L}\s'.-]+$/u.test(trimmedValue)) {
          return "Name can contain only letters, spaces, hyphens and apostrophes.";
        }
        return "";

      case "email":
        if (!trimmedValue) return "Please enter your email address.";
        if (trimmedValue.length > 150) return "Email address is too long.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedValue)) {
          return "Please enter a valid email address.";
        }
        return "";

      case "phone":
        if (!trimmedValue) return "Please enter your phone number.";
        if (!isValidPhoneNumber(trimmedValue)) {
          return "Please enter a valid phone number for the selected country.";
        }
        return "";

      case "service":
        if (!trimmedValue) return "Please select a service.";
        if (!services.includes(trimmedValue)) return "Please select a valid service.";
        return "";

      case "subject":
        if (!trimmedValue) return "Please enter a subject.";
        if (trimmedValue.length < 5) return "Subject must contain at least 5 characters.";
        if (trimmedValue.length > 120) return "Subject cannot exceed 120 characters.";
        return "";

      case "message":
        if (!trimmedValue) return "Please enter your message.";
        if (trimmedValue.length < 20) return "Message must contain at least 20 characters.";
        if (trimmedValue.length > 2000) return "Message cannot exceed 2,000 characters.";
        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    if (touched[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validateField(name, value)
      }));
    }

    setSubmitError("");
  };

  const handlePhoneChange = (value) => {
    const phone = value || "";

    setFormData((previous) => ({
      ...previous,
      phone
    }));

    if (touched.phone) {
      setErrors((previous) => ({
        ...previous,
        phone: validateField("phone", phone)
      }));
    }

    setSubmitError("");
  };

  const handlePhoneBlur = () => {
    setTouched((previous) => ({ ...previous, phone: true }));

    setErrors((previous) => ({
      ...previous,
      phone: validateField("phone", formData.phone)
    }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((previous) => ({ ...previous, [name]: true }));

    setErrors((previous) => ({
      ...previous,
      [name]: validateField(name, value)
    }));
  };

  const FieldError = ({ name }) => {
    if (!errors[name]) return null;

    return (
      <small
        id={`contact-${name}-error`}
        className="contact-field-error"
        role="alert"
      >
        {errors[name]}
      </small>
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    try {
      const sessionResponse = await fetch(
        "http://localhost/vsk-backend/check_user_session.php",
        {
          method: "GET",
          credentials: "include"
        }
      );

      const sessionData = await sessionResponse.json();

      if (
        !sessionResponse.ok ||
        !sessionData.success ||
        !sessionData.logged_in
      ) {
        setIsCustomerLoggedIn(false);
        setSubmitError("Please log in to submit your enquiry.");
        return;
      }
    } catch (error) {
      setSubmitError("Unable to verify your login. Please try again.");
      return;
    }

    const fieldNames = [
      "name", "email", "phone", "service", "subject", "message"
    ];

    const newErrors = {};
    const newTouched = {};

    fieldNames.forEach((field) => {
      newErrors[field] = validateField(field, formData[field]);
      newTouched[field] = true;
    });

    setErrors(newErrors);
    setTouched(newTouched);
    setSubmitError("");

    if (Object.values(newErrors).some((error) => error !== "")) {
      setSubmitError("Please correct the errors before submitting.");
      return;
    }

    setIsSubmitting(true);

    const normalizedPhone = formData.phone.replace(/[\s()-]/g, "");
    const whatsappWindow = window.open("about:blank", "_blank");

    try {
      const enquiryData = {
        full_name: formData.name.trim(),
        email: formData.email.trim(),
        phone: normalizedPhone,
        service: formData.service,
        subject: formData.subject.trim(),
        message: formData.message.trim()
      };

      const response = await fetch(
        "http://localhost/vsk-backend/contact.php",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(enquiryData)
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit your enquiry.");
      }

      const whatsappNumber = "919016114570";

      const whatsappMessage = `
New Enquiry - VSK Construction

Name: ${enquiryData.full_name}
Email: ${enquiryData.email}
Phone: ${enquiryData.phone}
Service: ${enquiryData.service}
Subject: ${enquiryData.subject}

Message:
${enquiryData.message}
      `;

      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappURL;
      } else {
        setSubmitError(
          "Your enquiry was saved successfully, but your browser blocked the WhatsApp window. Please allow pop-ups and contact us on WhatsApp."
        );
      }

      setFormData(initialFormData);
      setErrors({});
      setTouched({});
      setShowPopup(true);

    } catch (error) {
      console.error("Contact form error:", error);

      if (whatsappWindow) whatsappWindow.close();

      setSubmitError(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const goToLogin = () => {
    navigate("/user/login", {
      state: { from: "/contact#contact-form" }
    });
  };

  const goToRegister = () => {
    navigate("/user/register", {
      state: { from: "/contact#contact-form" }
    });
  };

  return (
    <section className="contact-page">

      <div className="contact-hero">
        <div className="container contact-hero-content">
          <span className="section-tag">CONTACT VSK CONSTRUCTION</span>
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
            Get In Touch <ArrowRight size={18} />
          </a>
        </div>
      </div>

      <div className="container">
        <div className="contact-info-section">
          <div className="contact-section-heading">
            <span className="section-tag">REACH OUT TO US</span>
            <h2>Let's Start a <span>Conversation</span></h2>
            <p>
              Have a project in mind? Connect with our team through
              your preferred contact method.
            </p>
          </div>

          <div className="contact-info-grid">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <a href={item.link} className="contact-info-card" key={index}>
                  <div className="contact-info-icon"><Icon size={27} /></div>
                  <h3>{item.title}</h3>
                  <strong>{item.detail}</strong>
                  <p>{item.subtext}</p>
                </a>
              );
            })}
          </div>
        </div>

        <div className="contact-form-section" id="contact-form">
          <div className="contact-form-info">
            <span className="section-tag">LET'S CONNECT</span>
            <h2>Tell Us About <span>Your Project</span></h2>
            <p>
              Every successful project starts with understanding
              your requirements. Share your project details with
              VSK Construction and let's discuss the right solution.
            </p>

            <div className="contact-form-benefits">
              <div><CheckCircle size={20} /><span>Specialized construction solutions</span></div>
              <div><CheckCircle size={20} /><span>Project-specific discussions</span></div>
              <div><CheckCircle size={20} /><span>Quality-focused workmanship</span></div>
            </div>

            <div className="contact-side-note">
              <MessageCircle size={25} />
              <div>
                <strong>Need assistance?</strong>
                <p>Contact our team to discuss your requirements.</p>
              </div>
            </div>
          </div>

          <div className="contact-form-box">
            <h3>Send Us an Enquiry</h3>
            <p>Fill in your project details below.</p>

            {checkingLogin ? (
              <div className="contact-login-prompt">
                <Lock size={35} />
                <h3>Checking your account...</h3>
                <p>Please wait while we verify your login.</p>
              </div>
            ) : !isCustomerLoggedIn ? (
              <div className="contact-login-prompt">
                <div className="contact-login-icon"><Lock size={35} /></div>
                <h3>Login Required</h3>
                <p>
                  Please log in to your VSK Construction customer
                  account or create a new account to fill in and
                  submit an enquiry.
                </p>

                <div className="contact-login-buttons">
                  <button
                    type="button"
                    className="contact-submit-button"
                    onClick={goToLogin}
                  >
                    Login <ArrowRight size={17} />
                  </button>

                  <button
                    type="button"
                    className="create-account-btn"
                    onClick={goToRegister}
                  >
                    Create Account
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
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
                      onBlur={handleBlur}
                      maxLength={80}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby="contact-name-error"
                      className={errors.name ? "input-invalid" : ""}
                    />
                    <FieldError name="name" />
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
                      onBlur={handleBlur}
                      maxLength={150}
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby="contact-email-error"
                      className={errors.email ? "input-invalid" : ""}
                    />
                    <FieldError name="email" />
                  </div>
                </div>

                <div className="contact-input-row">
                  <div className="contact-input-group">
                    <label htmlFor="contact-phone">Phone Number *</label>
                    <PhoneInput
                      id="contact-phone"
                      name="phone"
                      international
                      defaultCountry="IN"
                      countryCallingCodeEditable={false}
                      placeholder="Enter phone number"
                      value={formData.phone || undefined}
                      onChange={handlePhoneChange}
                      onBlur={handlePhoneBlur}
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby="contact-phone-error"
                      className={`contact-phone-input ${errors.phone ? "input-invalid" : ""}`}
                    />
                    <FieldError name="phone" />
                  </div>

                  <div className="contact-input-group">
                    <label htmlFor="contact-service">Service Required *</label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby="contact-service-error"
                      className={errors.service ? "input-invalid" : ""}
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option value={service} key={service}>{service}</option>
                      ))}
                    </select>
                    <FieldError name="service" />
                  </div>
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-subject">Subject *</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    placeholder="Enter enquiry subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={120}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby="contact-subject-error"
                    className={errors.subject ? "input-invalid" : ""}
                  />
                  <FieldError name="subject" />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-message">Your Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell us about your project requirements..."
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={2000}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby="contact-message-error"
                    className={errors.message ? "input-invalid" : ""}
                  />
                  <div className="contact-message-footer">
                    <FieldError name="message" />
                    <small>{formData.message.length}/2000</small>
                  </div>
                </div>

                <button
                  type="submit"
                  className="contact-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Enquiry & Continue to WhatsApp"}
                  {!isSubmitting && <Send size={17} />}
                </button>

                {submitError && (
                  <p className="contact-submit-error" role="alert">
                    {submitError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="contact-project-section">
        <div className="container contact-project-wrapper">
          <div className="contact-project-icon"><Building2 size={48} /></div>
          <div className="contact-project-content">
            <span>HAVE A PROJECT IN MIND?</span>
            <h2>Let's Build It Together.</h2>
            <p>
              From industrial flooring to RCC road construction,
              connect with VSK Construction for your next project.
            </p>
          </div>
          <a href="#contact-form" className="contact-project-button">
            Discuss Your Project <ArrowRight size={18} />
          </a>
        </div>
      </div>

      <div className="container contact-faq-section">
        <div className="contact-section-heading">
          <span className="section-tag">GOT QUESTIONS?</span>
          <h2>Frequently Asked <span>Questions</span></h2>
          <p>Learn more about our construction and flooring services.</p>
        </div>

        <div className="contact-faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`contact-faq-item ${openFaq === index ? "active" : ""}`}
              key={index}
            >
              <button
                type="button"
                className="contact-faq-question"
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                aria-expanded={openFaq === index}
              >
                <span>{faq.question}</span>
                <ChevronDown size={20} />
              </button>

              {openFaq === index && (
                <div className="contact-faq-answer"><p>{faq.answer}</p></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="contact-location-section" id="office">
        <div className="container contact-location-wrapper">
          <div className="contact-location-content">
            <span className="section-tag">OUR LOCATION</span>
            <h2>Find <span>VSK Construction</span></h2>
            <p>Get in touch with our team at our location in Vadodara, Gujarat.</p>

            <div className="contact-location-detail">
              <MapPin size={24} />
              <div>
                <strong>VSK Construction</strong>
                <p>Vitthalnagar - Ranoli, Vadodara, Gujarat, India</p>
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
              View on Google Maps <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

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

            <div className="contact-success-icon"><CheckCircle size={55} /></div>
            <h2 id="contact-success-title">Enquiry Submitted Successfully!</h2>
            <p>
              Thank you for contacting VSK Construction.
              Your enquiry has been successfully saved.
              WhatsApp has been opened with your enquiry details.
              Please press Send in WhatsApp to send your message.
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
