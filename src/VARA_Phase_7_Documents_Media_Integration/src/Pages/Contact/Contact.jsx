
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./Contact.css";

const contactItems = [
  {
    icon: "phone",
    label: "Call Us",
    value: "9585051952",
    href: "tel:+919585051952",
  },
  {
    icon: "mail",
    label: "Email Us",
    value: "Varaarchitects1@gmail.com",
    href: "mailto:Varaarchitects1@gmail.com",
  },
  {
    icon: "location",
    label: "Project Regions",
    value: "Coimbatore, Tirupur, Erode and Bangalore",
  },
  {
    icon: "calendar",
    label: "Established",
    value: "2023",
  },
];

const projectTypes = [
  "Residential Architecture",
  "Interior Design",
  "Spatial Planning",
  "Commercial Space Concepts",
  "3D Design Visualisation",
  "Other Enquiry",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

function ContactIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths = {
    phone: (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.07 9.93a16 16 0 0 0 6 6l1.29-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.68A2 2 0 0 1 22 16.92Z" />
      </>
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="1.5" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="1.5" />
        <path d="M7 2v6M17 2v6M3 10h18M8 14h2M14 14h2M8 17h2" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      width="27"
      height="27"
      aria-hidden="true"
      {...common}
    >
      {paths[type]}
    </svg>
  );
}

const Contact = () => {
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    message: "",
  });

  const [formError, setFormError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const phonePattern = /^[+]?[\d\s()-]{8,18}$/;

    if (!phonePattern.test(formData.phone.trim())) {
      setFormError("Please enter a valid phone number.");
      return;
    }

    const subject = encodeURIComponent(
      `Project Enquiry: ${formData.projectType}`
    );

    const body = encodeURIComponent(
      `Hello VARA Team,

I would like to discuss a project.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Project Type: ${formData.projectType}

Project Details:
${formData.message}

Thank you.`
    );

    window.location.href =
      `mailto:Varaarchitects1@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="vara-contact-page">

      {/* HERO */}

      <section className="contact-hero">

        <div className="contact-hero-image" />
        <div className="contact-hero-overlay" />

        <div className="contact-hero-inner">

          <motion.div
            className="contact-hero-content"
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
          >
            <motion.div className="contact-eyebrow" variants={fadeUp}>
              <span>Get In Touch</span>
              <i />
            </motion.div>

            <motion.h1 variants={fadeUp}>
              Let’s Discuss
              <br />
              Your <em>Project.</em>
            </motion.h1>

            <motion.p variants={fadeUp}>
              We’d be glad to understand your ideas, requirements
              and the kind of space you’d like to create.
            </motion.p>

            <motion.div
              className="contact-hero-actions"
              variants={fadeUp}
            >
              <a href="#contact-form" className="contact-gold-button">
                Start a Conversation
                <span>↗</span>
              </a>

              <a href="#contact-details" className="contact-text-link">
                <span className="contact-play-icon">↓</span>
                Contact Details
              </a>
            </motion.div>
          </motion.div>

          <div className="contact-hero-side-label">
            <span>Architecture</span>
            <span>Interiors</span>
            <span>Spatial Design</span>
          </div>

        </div>
      </section>

      {/* ENQUIRY FORM */}

      <section className="contact-form-section" id="contact-form">

        <div className="contact-form-container">

          <motion.div
            className="contact-form-intro"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="contact-section-eyebrow">
              <span>Write To Us</span>
              <i />
            </div>

            <h2>
              Tell Us About
              <br />
              Your <em>Project.</em>
            </h2>

            <p>
              Every meaningful space begins with a conversation.
              Share your ideas with us.
            </p>

            <div className="contact-intro-line" />
          </motion.div>

          <motion.div
            className="contact-form-panel"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <form onSubmit={handleSubmit}>

              <div className="contact-input-grid">

                <div className="contact-field">
                  <label htmlFor="contact-name">
                    Your Name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone">
                    Phone Number <span>*</span>
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">
                    Email Address <span>*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-project">
                    Project Type <span>*</span>
                  </label>

                  <select
                    id="contact-project"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Select project type
                    </option>

                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              <div className="contact-field contact-message-field">
                <label htmlFor="contact-message">
                  Project Details <span>*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us about your project, ideas and requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>

              {formError && (
                <p className="contact-form-error" role="alert">
                  {formError}
                </p>
              )}

              <div className="contact-submit-row">
                <p>
                  Fields marked <span>*</span> are required.
                </p>

                <button type="submit" className="contact-submit-button">
                  Send Enquiry
                  <span>↗</span>
                </button>
              </div>

              <p className="contact-form-note">
                Your email application will open with your enquiry details.
              </p>

            </form>
          </motion.div>

        </div>
      </section>

      {/* CONTACT DETAILS STRIP */}

      <section className="contact-details-strip" id="contact-details">

        <div className="contact-details-inner">

          {contactItems.map((item, index) => (
            <motion.div
              className="contact-detail-item"
              key={item.label}
              variants={fadeUp}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="contact-detail-icon">
                <ContactIcon type={item.icon} />
              </div>

              <div className="contact-detail-text">
                <span>{item.label}</span>

                {item.href ? (
                  <a href={item.href}>{item.value}</a>
                ) : (
                  <strong>{item.value}</strong>
                )}
              </div>
            </motion.div>
          ))}

        </div>
      </section>

      {/* STUDIO INVITATION */}

      <section className="contact-studio">

        <div className="contact-studio-image">
          <img
            src="/images/vara/contact/contact-studio.jpg"
            alt="VARA architectural design visualisation"
            loading="lazy"
          />
        </div>

        <div className="contact-studio-content">

          <div className="contact-section-eyebrow">
            <span>Visit Our Studio</span>
            <i />
          </div>

          <h2>
            Let’s <em>Meet</em>
            <br />
            in Person.
          </h2>

          <p>
            Connect with VARA to discuss your architectural,
            interior and spatial design requirements.
          </p>

          <div className="contact-studio-actions">

            <a
              href="tel:+919585051952"
              className="contact-studio-button"
            >
              <ContactIcon type="phone" />
              Contact Our Studio
              <span>↗</span>
            </a>

            <a
              href="mailto:Varaarchitects1@gmail.com"
              className="contact-studio-email"
            >
              Send an Email
            </a>

          </div>

          <div className="contact-studio-bottom">
            <span>VARA</span>
            <span>Architecture / Interiors / Spatial Design</span>
          </div>

        </div>

        <div className="contact-studio-decoration" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

      </section>

    </main>
  );
};

export default Contact;
