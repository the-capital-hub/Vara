
import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./FeaturedProjects.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "01",
    name: "Arun’s Residence",
    category: "Residential Architecture",
    image: "/images/arun-residence.jpg",
    link: "/projects/arun-residence",
    className: "vara-project-large",
    alt: "Arun's Residence architectural exterior concept",
  },
  {
    id: "02",
    name: "Kavitha Residence",
    category: "Residential Architecture",
    image: "/images/kavitha-residence.jpg",
    link: "/projects/kavitha-residence",
    className: "vara-project-side",
    alt: "Kavitha Residence architectural exterior concept",
  },
  {
    id: "03",
    name: "Sharma’s Residence",
    category: "Residential Architecture",
    image: "/images/sharma-residence.jpg",
    link: "/projects/sharma-residence",
    className: "vara-project-side",
    alt: "Sharma's Residence architectural exterior concept",
  },
  {
    id: "04",
    name: "Mohanraj Residence",
    category: "Residential Interiors",
    image: "/images/mohanraj-residence.jpg",
    link: "/projects/mohanraj-residence",
    className: "vara-project-small",
    alt: "Mohanraj Residence interior design concept",
  },
  {
    id: "05",
    name: "Ramkumar Residence",
    category: "Residential Interiors",
    image: "/images/ramkumar-residence.jpg",
    link: "/projects/ramkumar-residence",
    className: "vara-project-small",
    alt: "Ramkumar Residence interior design concept",
  },
  {
    id: "06",
    name: "Sivachandran Residence",
    category: "Residential Interiors",
    image: "/images/sivachandran-residence.jpg",
    link: "/projects/sivachandran-residence",
    className: "vara-project-small",
    alt: "Sivachandran Residence interior design concept",
  },
  {
    id: "07",
    name: "Easwaran Kovil Bridge Food Court",
    category: "Commercial Architecture",
    image: "/images/easwaran-food-court.jpg",
    link: "/projects/easwaran-kovil-bridge-food-court",
    className: "vara-project-small",
    alt: "Easwaran Kovil Bridge Food Court commercial design concept",
  },
];

const FeaturedProjects = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      const headerItems = section.querySelectorAll(
        ".vara-featured-eyebrow, .vara-featured-heading, .vara-featured-accent, .vara-featured-description"
      );

      gsap.fromTo(
        headerItems,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(".vara-featured-header"),
            start: "top 82%",
            once: true,
          },
        }
      );

      const cards = section.querySelectorAll(".vara-project-card");

      gsap.fromTo(
        cards,
        {
          y: 42,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(".vara-project-grid"),
            start: "top 84%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelector(".vara-featured-footer"),
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section.querySelector(".vara-featured-footer"),
            start: "top 95%",
            once: true,
          },
        }
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      className="vara-featured"
      id="featured-projects"
      ref={sectionRef}
    >
      <div className="vara-featured-container">
        <div className="vara-featured-header">
          <div className="vara-featured-heading-wrap">
            <div className="vara-featured-eyebrow">
              <span>FEATURED PROJECTS</span>
              <span className="vara-featured-eyebrow-line" />
            </div>

            <h2 className="vara-featured-heading">
              Spaces That Reflect
              <br />
              Thoughtful <em>Design.</em>
            </h2>

            <span className="vara-featured-accent" />
          </div>

          <div className="vara-featured-description">
            <p>
              Explore selected residential and commercial design concepts
              from VARA’s portfolio.
            </p>
          </div>
        </div>

        <div className="vara-project-grid">
          {projects.map((project) => (
            <Link
              to={project.link}
              key={project.id}
              className={`vara-project-card ${project.className}`}
              aria-label={`View ${project.name}`}
            >
              <img
                src={project.image}
                alt={project.alt}
                className="vara-project-image"
                loading="lazy"
                decoding="async"
              />

              <div className="vara-project-overlay" />

              <span className="vara-project-number">
                {project.id}
              </span>

              <div className="vara-project-info">
                <div className="vara-project-text">
                  <h3>{project.name}</h3>
                  <span>{project.category}</span>
                </div>

                <span className="vara-project-arrow" aria-hidden="true">
                  <ArrowUpRight strokeWidth={1.5} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="vara-featured-footer">
          <span className="vara-featured-footer-line" />

          <Link to="/projects" className="vara-featured-button">
            <span>Explore All Projects</span>
            <ArrowRight size={20} strokeWidth={1.6} />
          </Link>

          <span className="vara-featured-footer-line" />
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
