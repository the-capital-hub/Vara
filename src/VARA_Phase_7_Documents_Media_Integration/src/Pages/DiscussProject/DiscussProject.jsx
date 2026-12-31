
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./DiscussProject.css";

const projectTypes = [
  "Residential Architecture",
  "Interior Design",
  "Spatial Planning",
  "Commercial Space Concepts",
  "3D Design Visualisation",
  "2D Planning and Design Drawings",
  "Other",
];

const budgetOptions = [
  "Below ₹10 Lakhs",
  "₹10 Lakhs to ₹25 Lakhs",
  "₹25 Lakhs to ₹50 Lakhs",
  "₹50 Lakhs to ₹1 Crore",
  "Above ₹1 Crore",
  "To Be Discussed",
];

const consultationOptions = [
  { label: "Studio Visit", value: "Studio Visit", icon: "calendar" },
  { label: "Online Meeting", value: "Online Meeting", icon: "video" },
  { label: "Phone Call", value: "Phone Call", icon: "phone" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

function ProjectIcon({ type, size = 24 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const icons = {
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.07 9.93a16 16 0 0 0 6 6l1.29-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.68A2 2 0 0 1 22 16.92Z" />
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
    layers: (
      <>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="1.5" />
        <path d="M7 2v6M17 2v6M3 10h18M8 14h2M14 14h2" />
      </>
    ),
    video: (
      <>
        <rect x="2" y="5" width="14" height="14" rx="2" />
        <path d="m16 10 6-4v12l-6-4" />
      </>
    ),
    document: (
      <>
        <path d="M6 2h8l5 5v15H6z" />
        <path d="M14 2v6h5M9 13h7M9 17h7" />
      </>
    ),
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9M9 21v-7h6v7" />
      </>
    ),
    commercial: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="1" />
        <path d="M8 8h2M14 8h2M8 12h2M14 12h2M8 16h2M14 16h2" />
      </>
    ),
    interior: (
      <>
        <path d="M4 12v7h16v-7M4 12h16M6 12V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4M8 19v2M16 19v2" />
      </>
    ),
  };

  return <svg {...common}>{icons[type] || icons.layers}</svg>;
}

const DiscussProject = () => {
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    location: "",
    budget: "",
    details: "",
    consultation: "Studio Visit",
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.trim();
    const cleanEmail = formData.email.trim();
    const cleanLocation = formData.location.trim();
    const cleanDetails = formData.details.trim();

    if (
      !cleanName ||
      !cleanPhone ||
      !cleanEmail ||
      !formData.projectType ||
      !cleanLocation ||
      !cleanDetails
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const phonePattern = /^[+]?[\d\s()-]{8,18}$/;

    if (!phonePattern.test(cleanPhone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    setIsSubmitting(true);

    const subject = encodeURIComponent(
      `New Project Enquiry | ${formData.projectType}`
    );

    const body = encodeURIComponent(
      `Hello VARA Team,

I would like to discuss a project with you.

PERSONAL DETAILS

Name: ${cleanName}
Phone: ${cleanPhone}
Email: ${cleanEmail}

PROJECT DETAILS

Project Type: ${formData.projectType}
Project Location: ${cleanLocation}
Estimated Budget: ${formData.budget || "Not specified"}

Project Requirements:
${cleanDetails}

PREFERRED CONSULTATION

${formData.consultation}

Thank you.`
    );

    window.location.href =
      `mailto:Varaarchitects1@gmail.com?subject=${subject}&body=${body}`;

    window.setTimeout(() => {
      setIsSubmitting(false);
    }, 1200);
  };

  const processSteps = [
    {
      number: "01",
      title: "Discuss",
      description: "Understand your needs and project goals.",
      icon: "mail",
    },
    {
      number: "02",
      title: "Conceptualise",
      description: "Explore ideas and design possibilities.",
      icon: "layers",
    },
    {
      number: "03",
      title: "Design",
      description: "Develop considered design solutions.",
      icon: "commercial",
    },
    {
      number: "04",
      title: "Present",
      description: "Present the design with clarity and care.",
      icon: "document",
    },
  ];

  return (
    <main className="vara-discuss-page">

      {/* HERO SECTION */}

      <section className="discuss-hero">
        <div className="discuss-hero-image" />
        <div className="discuss-hero-overlay" />

        <div className="discuss-hero-inner">
          <motion.div
            className="discuss-hero-copy"
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
          >
            <motion.div className="discuss-eyebrow" variants={fadeUp}>
              <span>Discuss Your Project</span>
              <i />
            </motion.div>

            <motion.h1 variants={fadeUp}>
              From Your Ideas
              <br />
              to a Thoughtful
              <br />
              <em>Design.</em>
            </motion.h1>

            <motion.p variants={fadeUp}>
              Share your requirements with us and let’s
              explore the right design approach for your space.
            </motion.p>

            <motion.div
              className="discuss-category-list"
              variants={fadeUp}
            >
              <div>
                <ProjectIcon type="home" size={28} />
                <span>Residential</span>
              </div>

              <div>
                <ProjectIcon type="commercial" size={28} />
                <span>Commercial</span>
              </div>

              <div>
                <ProjectIcon type="interior" size={28} />
                <span>Interiors</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PROJECT ENQUIRY */}

      <section className="discuss-form-section" id="project-enquiry">
        <div className="discuss-form-container">

          <motion.div
            className="discuss-form-intro"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="discuss-eyebrow dark">
              <span>Project Enquiry</span>
              <i />
            </div>

            <h2>
              Let’s Plan
              <br />
              Your Project
              <br />
              <em>Together.</em>
            </h2>

            <p>
              Tell us about your project, preferences and goals.
              Our team will get in touch to discuss a suitable
              design approach for your space.
            </p>

            <div className="discuss-intro-image">
              <img
                src="/images/vara/discuss-project/discuss-form-visual.jpg"
                alt="Warm luxury interior with natural materials"
                loading="lazy"
              />
              <div className="discuss-intro-image-caption">
                Thoughtful spaces. Considered details.
              </div>
            </div>
          </motion.div>

          <motion.div
            className="discuss-form-card"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          >
            <form onSubmit={handleSubmit}>

              <div className="discuss-fields-grid">

                <div className="discuss-field">
                  <label htmlFor="discuss-name">
                    Your Name <span>*</span>
                  </label>

                  <div className="discuss-input-wrap">
                    <ProjectIcon type="user" />
                    <input
                      id="discuss-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={updateField}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div className="discuss-field">
                  <label htmlFor="discuss-phone">
                    Phone Number <span>*</span>
                  </label>

                  <div className="discuss-input-wrap">
                    <ProjectIcon type="phone" />
                    <input
                      id="discuss-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={updateField}
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>

                <div className="discuss-field">
                  <label htmlFor="discuss-email">
                    Email Address <span>*</span>
                  </label>

                  <div className="discuss-input-wrap">
                    <ProjectIcon type="mail" />
                    <input
                      id="discuss-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={updateField}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="discuss-field">
                  <label htmlFor="discuss-type">
                    Project Type <span>*</span>
                  </label>

                  <div className="discuss-input-wrap">
                    <ProjectIcon type="layers" />
                    <select
                      id="discuss-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={updateField}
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

                <div className="discuss-field">
                  <label htmlFor="discuss-location">
                    Project Location <span>*</span>
                  </label>

                  <div className="discuss-input-wrap">
                    <ProjectIcon type="location" />
                    <input
                      id="discuss-location"
                      type="text"
                      name="location"
                      placeholder="Enter project location"
                      value={formData.location}
                      onChange={updateField}
                      autoComplete="address-level2"
                      required
                    />
                  </div>
                </div>

                <div className="discuss-field">
                  <label htmlFor="discuss-budget">
                    Estimated Budget
                  </label>

                  <div className="discuss-input-wrap">
                    <ProjectIcon type="layers" />
                    <select
                      id="discuss-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={updateField}
                    >
                      <option value="">
                        Select budget range
                      </option>

                      {budgetOptions.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              <div className="discuss-field discuss-details-field">
                <label htmlFor="discuss-details">
                  Project Details <span>*</span>
                </label>

                <div className="discuss-textarea-wrap">
                  <ProjectIcon type="document" />
                  <textarea
                    id="discuss-details"
                    name="details"
                    rows="4"
                    placeholder="Tell us about your project, space, requirements and specific ideas..."
                    value={formData.details}
                    onChange={updateField}
                    required
                  />
                </div>
              </div>

              <fieldset className="discuss-consultation">
                <legend>Preferred Consultation</legend>

                <div className="discuss-consultation-options">
                  {consultationOptions.map((option) => (
                    <label
                      key={option.value}
                      className={
                        formData.consultation === option.value
                          ? "discuss-consultation-option selected"
                          : "discuss-consultation-option"
                      }
                    >
                      <input
                        type="radio"
                        name="consultation"
                        value={option.value}
                        checked={formData.consultation === option.value}
                        onChange={updateField}
                      />

                      <ProjectIcon type={option.icon} size={22} />
                      <span>{option.label}</span>
                      <i className="discuss-radio-indicator" />
                    </label>
                  ))}
                </div>
              </fieldset>

              {error && (
                <p className="discuss-error" role="alert">
                  {error}
                </p>
              )}

              <div className="discuss-submit-row">
                <p>
                  <span>*</span> Required fields
                </p>

                <button
                  type="submit"
                  className="discuss-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Preparing Enquiry..." : "Submit Enquiry"}
                  <span>↗</span>
                </button>
              </div>

              <p className="discuss-form-note">
                Your email application will open with the enquiry details.
              </p>

            </form>
          </motion.div>

        </div>
      </section>

      {/* DESIGN PROCESS */}

      <section className="discuss-process">
        <div className="discuss-process-inner">

          <motion.div
            className="discuss-process-heading"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="discuss-eyebrow">
              <span>Our Process</span>
              <i />
            </div>

            <h2>
              A Clear and
              <br />
              Collaborative
              <br />
              <em>Design Journey.</em>
            </h2>
          </motion.div>

          <motion.div
            className="discuss-process-steps"
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {processSteps.map((step) => (
              <motion.div
                className="discuss-process-step"
                key={step.number}
                variants={fadeUp}
              >
                <div className="discuss-step-icon">
                  <ProjectIcon type={step.icon} size={25} />
                </div>

                <span className="discuss-step-number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* DIRECT CONTACT */}

      <section className="discuss-direct-contact">

        <div className="discuss-contact-background" />

        <div className="discuss-direct-inner">

          <motion.div
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="discuss-eyebrow dark">
              <span>Also Reach Us Directly</span>
              <i />
            </div>

            <div className="discuss-direct-items">

              <a
                className="discuss-direct-item"
                href="tel:+919585051952"
              >
                <ProjectIcon type="phone" size={30} />

                <div>
                  <span>Call Us</span>
                  <strong>9585051952</strong>
                </div>
              </a>

              <a
                className="discuss-direct-item"
                href="mailto:Varaarchitects1@gmail.com"
              >
                <ProjectIcon type="mail" size={30} />

                <div>
                  <span>Email Us</span>
                  <strong>Varaarchitects1@gmail.com</strong>
                </div>
              </a>

              <a
                className="discuss-direct-item"
                href="https://wa.me/919585051952"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ProjectIcon type="phone" size={30} />

                <div>
                  <span>WhatsApp</span>
                  <strong>Chat With Us ↗</strong>
                </div>
              </a>

            </div>
          </motion.div>

        </div>
      </section>

    </main>
  );
};

export default DiscussProject;
