
import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Residential Architecture",
    subtitle: "Architecture That Reflects Your Lifestyle",
    description:
      "A home is more than a structure. It is a reflection of the people who live in it. VARA explores residential architectural concepts through considered massing, facade composition, proportions and spatial character.",
    image: "/images/vara/residential-architecture.jpg",
    imageAlt: "Contemporary residential architecture concept",
    cta: "Explore Service",
  },
  {
    number: "02",
    title: "Interior Design",
    subtitle: "Interiors That Bring Spaces to Life",
    description:
      "Thoughtfully designed interiors can transform everyday experiences. We explore material palettes, lighting, textures, furniture arrangements and detailed finishes to create visually cohesive environments.",
    image: "/images/vara/interior-design.jpg",
    imageAlt: "Premium contemporary interior design concept",
    cta: "Explore Service",
  },
  {
    number: "03",
    title: "Spatial Planning",
    subtitle: "Making Every Space Work Better",
    description:
      "Good spatial planning creates a natural connection between different areas. We consider room organisation, circulation, furniture zones and the relationship between spaces to develop functional environments.",
    image: "/images/vara/spatial-planning.jpg",
    imageAlt: "Thoughtfully planned architectural interior space",
    cta: "Explore Service",
  },
  {
    number: "04",
    title: "Commercial Space Concepts",
    subtitle: "Creating Engaging Commercial Environments",
    description:
      "Commercial spaces should offer more than functionality. VARA explores customer facing environments and shared public spaces with attention to circulation, seating, spatial relationships and visual identity.",
    image: "/images/vara/commercial-spaces.jpg",
    imageAlt: "Contemporary commercial architecture concept",
    cta: "Explore Service",
  },
  {
    number: "05",
    title: "3D Design Visualisation",
    subtitle: "See Your Ideas Take Shape",
    description:
      "Visualisation helps communicate architectural and interior concepts before execution. We develop interior and exterior design visualisations to present design ideas, materials, lighting and spatial compositions.",
    image: "/images/vara/3d-visualisation.jpg",
    imageAlt: "Architectural 3D design visualisation",
    cta: "Explore Service",
  },
  {
    number: "06",
    title: "2D Planning & Design Drawings",
    subtitle: "Turning Design Ideas Into Drawings",
    description:
      "2D planning and design drawings help communicate spatial layouts and design information in a structured format. Contact our team to discuss the drawing requirements and available scope of services.",
    image: "/images/vara/2d-planning.jpg",
    imageAlt: "Architectural planning and design drawings",
    cta: "Explore Service",
  },
];

const serviceHighlights = [
  {
    icon: "layers",
    title: "Concept to Completion",
    subtitle: "End to End Design Support",
  },
  {
    icon: "leaf",
    title: "Function Meets Aesthetics",
    subtitle: "Beautiful and Practical Spaces",
  },
  {
    icon: "diamond",
    title: "Tailored to Your Needs",
    subtitle: "Personalised Design Solutions",
  },
];

function HighlightIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (type === "layers") {
    return (
      <svg viewBox="0 0 48 48" {...common}>
        <path d="M24 5 5 15l19 10 19-10L24 5Z" />
        <path d="m5 24 19 10 19-10M5 33l19 10 19-10" />
      </svg>
    );
  }

  if (type === "leaf") {
    return (
      <svg viewBox="0 0 48 48" {...common}>
        <path d="M40 7C23 7 9 13 9 28c0 7 5 11 11 11C35 39 40 22 40 7Z" />
        <path d="M7 43c7-12 14-19 26-27" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" {...common}>
      <path d="M24 5 44 16 24 43 4 16 24 5Z" />
      <path d="m4 16 40 0M17 16l7 27 7-27M17 16l7-11 7 11" />
    </svg>
  );
}

const Services = () => {
  return (
    <main className="vara-services-page">

      {/* HERO SECTION */}
      <section className="vara-services-hero">
        <div className="vara-services-hero-image" />
        <div className="vara-services-hero-overlay" />

        <div className="vara-services-hero-content">
          <div className="vara-services-eyebrow">
            <span>OUR SERVICES</span>
            <span className="vara-services-eyebrow-line" />
          </div>

          <h1>
            Design Services
            <br />
            That Shape
            <br />
            Better Living
          </h1>

          <p>
            A comprehensive range of architecture, interior and
            spatial design services, tailored to create functional,
            timeless and meaningful spaces.
          </p>

          <div className="vara-services-hero-actions">
            <Link to="/contact" className="vara-services-primary-btn">
              Discuss Your Project
              <span>↗</span>
            </Link>

            <a href="#vara-services-list" className="vara-services-approach-link">
              <span className="vara-services-play-icon">▶</span>
              Our Approach
            </a>
          </div>
        </div>
      </section>

      {/* HIGHLIGHT STRIP */}
      <section className="vara-services-highlights">
        <div className="vara-services-highlights-inner">
          {serviceHighlights.map((item, index) => (
            <div className="vara-services-highlight" key={item.title}>
              <div className="vara-services-highlight-icon">
                <HighlightIcon type={item.icon} />
              </div>

              <div className="vara-services-highlight-copy">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES GRID */}
      <section
        className="vara-services-list-section"
        id="vara-services-list"
      >
        <div className="vara-services-section-heading">
          <div className="vara-services-heading-title">
            <div className="vara-services-eyebrow dark">
              <span className="vara-services-eyebrow-line" />
              <span>WHAT WE OFFER</span>
            </div>

            <h2>
              Our
              <br />
              Services
            </h2>
          </div>

          <div className="vara-services-heading-description">
            <p>
              From architecture to interiors, we deliver well planned,
              thoughtfully designed spaces for modern living and working.
            </p>
          </div>
        </div>

        <div className="vara-services-grid">
          {services.map((service) => (
            <article className="vara-service-card" key={service.number}>
              <img
                src={service.image}
                alt={service.imageAlt}
                className="vara-service-card-image"
                loading="lazy"
              />

              <div className="vara-service-card-overlay" />

              <div className="vara-service-card-content">
                <span className="vara-service-card-number">
                  {service.number}
                </span>

                <div className="vara-service-card-bottom">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link
                    to="/contact"
                    className="vara-service-card-link"
                    aria-label={`${service.cta}: ${service.title}`}
                  >
                    <span>↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="vara-services-cta">
        <div className="vara-services-cta-image" />
        <div className="vara-services-cta-overlay" />

        <div className="vara-services-cta-content">
          <div className="vara-services-cta-copy">
            <h2>
              Let’s Design
              <br />
              a Space Together.
            </h2>

            <p>
              Share your ideas with us and let's create a space
              that truly reflects your vision.
            </p>

            <Link to="/contact" className="vara-services-primary-btn">
              Start Your Project
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Services;
