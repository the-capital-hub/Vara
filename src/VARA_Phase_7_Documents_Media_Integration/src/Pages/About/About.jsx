
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Layers3,
  MapPin,
  Building2,
  Leaf,
  Sun,
} from "lucide-react";

import "./About.css";

const IMAGES = {
  hero: "/images/vara/about-studio.jpg",
  founder: "/images/vara/founder-placeholder.jpg",
  planning: "/images/vara/planning.jpg",
  materials: "/images/vara/materials.jpg",
  experience: "/images/vara/experience.jpg",
  vision: "/images/vara/about-hero.jpg",
  mission: "/images/vara/mission-bg.jpg",
  cta: "/images/vara/cta-background.jpg",
  projects: [
    "/images/vara/Arun_Residence-concept.jpg",
    "/images/vara/Mohanraj_Residence-concept.jpg",
    "/images/vara/Ramkumar_Residence-concept.jpg",
  ],
};

const facts = [
  {
    icon: CalendarDays,
    number: "2023",
    title: "Established",
  },
  {
    icon: Layers3,
    number: "03",
    title: "Design Disciplines",
    detail: "Architecture, Interiors, Spatial",
  },
  {
    icon: MapPin,
    number: "04",
    title: "Project Regions",
    detail: "Coimbatore, Tirupur, Erode, Bangalore",
  },
  {
    icon: Building2,
    number: "VARA",
    title: "Architecture & Design",
  },
];

const principles = [
  {
    number: "01",
    icon: Layers3,
    title: "Thoughtful Planning",
    description:
      "Understanding how people interact with spaces and organising them to support their needs.",
    image: IMAGES.planning,
  },
  {
    number: "02",
    icon: Leaf,
    title: "Material Expression",
    description:
      "Exploring textures, finishes, colours and materials to create depth and visual harmony.",
    image: IMAGES.materials,
  },
  {
    number: "03",
    icon: Sun,
    title: "Everyday Experience",
    description:
      "Considering natural light, artificial lighting, circulation and comfort in every design concept.",
    image: IMAGES.experience,
  },
];

const projects = [
  {
    title: "Arun Residence",
    category: "Residential Design Concept",
    image: IMAGES.projects[0],
  },
  {
    title: "Mohanraj Residence",
    category: "Residential Design Concept",
    image: IMAGES.projects[1],
  },
  {
    title: "Ramkumar Residence",
    category: "Residential Design Concept",
    image: IMAGES.projects[2],
  },
];

const ImageWithFallback = ({
  src,
  alt,
  className = "",
  loading = "lazy",
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div
      className={`vara-image-frame ${
        failed ? "vara-image-missing" : ""
      } ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="vara-image-fallback">VARA</span>
      )}
    </div>
  );
};

const Eyebrow = ({ children, light = false }) => (
  <div className={`vara-eyebrow ${light ? "vara-light-eyebrow" : ""}`}>
    <span>{children}</span>
    <i aria-hidden="true" />
  </div>
);

const About = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const revealItems = page.querySelectorAll("[data-reveal]");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reduceMotion ||
      !("IntersectionObserver" in window)
    ) {
      revealItems.forEach((item) =>
        item.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    revealItems.forEach((item) =>
      observer.observe(item)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <main className="vara-about" ref={pageRef}>

      {/* HERO */}

      <section className="vara-about-hero">

        <div className="vara-hero-background">
          <ImageWithFallback
            src={IMAGES.hero}
            alt="Warm contemporary interior concept by VARA"
            loading="eager"
          />
        </div>

        <div className="vara-hero-shade" />

        <div className="vara-hero-content">
          <div className="vara-hero-intro">


            <h1>
              Designing
              <br />
              Spaces That
              <br />
              <em>Feel Right.</em>
            </h1>

            <p>
              A thoughtful approach to architecture,
              interiors and spatial design.
            </p>

            <a
              href="/contact"
              className="vara-hero-button"
            >
              Discuss Your Project
              <ArrowUpRight size={18} />
            </a>

          </div>
        </div>

        <div className="vara-hero-bottom">
          <span>VARA / ESTABLISHED 2023</span>
          <span>
            ARCHITECTURE · INTERIORS · SPATIAL DESIGN
          </span>
        </div>

      </section>

      {/* ABOUT THE STUDIO */}

      <section className="vara-studio-section">

        <div
          className="vara-founder-frame"
          data-reveal="left"
        >

          <div className="vara-founder-accent" />

          <ImageWithFallback
            src={IMAGES.founder}
            alt="Illustrative studio portrait placeholder for the founder section"
            className="vara-founder-photo"
          />

          <div className="vara-founder-overlay">
            <span>Ar. Varun Prakash</span>
            <small>FOUNDER | VARA</small>
          </div>

        </div>

        <div
          className="vara-studio-content"
          data-reveal="right"
        >

          <Eyebrow>
            THE STUDIO
          </Eyebrow>

          <h2>About Us</h2>

          <p>
            Founded in 2023 by Ar. Varun Prakash,
            VARA is an architecture, interiors and
            spatial design practice working across
            Coimbatore, Tirupur, Erode and Bangalore.
          </p>

          <p>
            Our studio explores the relationship
            between architecture, materials, light
            and everyday experiences.
          </p>

          <p>
            Our portfolio includes contemporary
            residential exteriors, detailed home
            interiors and commercial spatial concepts.
          </p>

          <p>
            We believe good design goes beyond
            appearance. It is about creating
            environments that are practical,
            comfortable and visually meaningful.
          </p>

          <p>
            From architectural forms to interior
            environments, we approach every concept
            with attention to proportions, materials,
            lighting and spatial organisation.
          </p>

        </div>

      </section>

      {/* STUDIO INFORMATION */}

      <section
        className="vara-facts-section"
        aria-label="Studio information"
      >

        {facts.map((fact, index) => {
          const Icon = fact.icon;

          return (
            <div
              className="vara-fact"
              key={fact.title}
              data-reveal="up"
              style={{
                "--reveal-delay": `${index * 90}ms`,
              }}
            >

              <Icon
                size={33}
                strokeWidth={1.35}
                aria-hidden="true"
              />

              <div className="vara-fact-text">

                <strong>{fact.number}</strong>

                <span>{fact.title}</span>

                {fact.detail && (
                  <small>{fact.detail}</small>
                )}

              </div>

            </div>
          );
        })}

      </section>

      {/* DESIGN PHILOSOPHY */}

      <section className="vara-philosophy-section">

        <div
          className="vara-philosophy-heading"
          data-reveal="up"
        >

          <div>

            <Eyebrow>
              OUR PHILOSOPHY
            </Eyebrow>

            <h2>
              Simplicity.
              <br />
              Functionality.
              <br />
              <em>Character.</em>
            </h2>

          </div>

          <p>
            At VARA, we believe that the best spaces
            are those where every element has a purpose.
          </p>

        </div>

        <div className="vara-principle-grid">

          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                className="vara-principle-card"
                key={item.number}
                data-reveal="up"
                style={{
                  "--reveal-delay": `${index * 130}ms`,
                }}
              >

                <div className="vara-principle-image">

                  <ImageWithFallback
                    src={item.image}
                    alt={`${item.title} design concept`}
                  />

                  <div className="vara-principle-image-overlay" />

                  <span className="vara-principle-number">
                    {item.number}
                  </span>

                </div>

                <div className="vara-principle-content">

                  <div className="vara-principle-icon">
                    <Icon
                      size={31}
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* VISION AND MISSION */}

      <section className="vara-purpose-section">

        <article
          className="vara-vision-panel"
          data-reveal="left"
        >

          <div className="vara-purpose-content">

            <Eyebrow light>
              OUR VISION
            </Eyebrow>

            <h2 style={{color:"white"}}>Thoughtful Design.</h2>

            <p>
              To create thoughtful architectural and
              interior design experiences that bring
              together creativity, functionality and
              timeless visual appeal.
            </p>

          </div>

        </article>

        <article
          className="vara-mission-panel"
          data-reveal="right"
        >

          <div className="vara-purpose-content">

            <Eyebrow>
              OUR MISSION
            </Eyebrow>

            <h2>Meaningful Spaces.</h2>

            <p>
              To understand each design requirement
              and translate it into considered spatial
              solutions through careful planning,
              material exploration and attention to detail.
            </p>

          </div>

        </article>

      </section>

      {/* SELECTED PROJECTS */}

      <section className="vara-projects-section">

        <div
          className="vara-projects-heading"
          data-reveal="up"
        >

          <div>
            <Eyebrow>
              FEATURED WORKS
            </Eyebrow>

            <h2>Selected Projects</h2>
          </div>

          <a
            href="/projects"
            className="vara-view-projects"
          >
            View All Projects
            <ArrowUpRight size={17} />
          </a>

        </div>

        <div className="vara-project-grid">

          {projects.map((project, index) => (

            <a
              href="/projects"
              className="vara-project-card"
              key={project.title}
              data-reveal="up"
              style={{
                "--reveal-delay": `${index * 130}ms`,
              }}
            >

              <div className="vara-project-image">

                <ImageWithFallback
                  src={project.image}
                  alt={`${project.title} architectural design concept`}
                />

                <span className="vara-project-number">
                  0{index + 1}
                </span>

                <span className="vara-project-arrow">
                  <ArrowUpRight size={20} />
                </span>

              </div>

              <div className="vara-project-info">

                <div>
                  <h3>{project.title}</h3>
                  <span>{project.category}</span>
                </div>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />

              </div>

            </a>

          ))}

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="vara-final-cta">

        <div className="vara-cta-image">
          <ImageWithFallback
            src={IMAGES.cta}
            alt="Atmospheric architectural material detail"
          />
        </div>

        <div className="vara-cta-overlay" />

        <div
          className="vara-cta-content"
          data-reveal="left"
        >

          <span>
            LET'S CREATE SOMETHING MEANINGFUL
          </span>

          <h2>Have a Project in Mind?</h2>

        </div>

        <a
          href="/contact"
          className="vara-cta-button"
          data-reveal="right"
        >
          Discuss Your Project
          <ArrowUpRight size={18} />
        </a>

      </section>

    </main>
  );
};

export default About;
