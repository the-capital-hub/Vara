
import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./FeaturedProjects.module.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "01",
    name: "Arun’s Residence",
    category: "Residential Architecture",
    image: "/images/arun-residence.jpg",
    link: "/projects/arun-residence",
    className: "large",
    alt: "Arun's Residence architectural exterior concept",
  },
  {
    id: "02",
    name: "Kavitha Residence",
    category: "Residential Architecture",
    image: "/images/kavitha-residence.jpg",
    link: "/projects/kavitha-residence",
    className: "side",
    alt: "Kavitha Residence architectural exterior concept",
  },
  {
    id: "03",
    name: "Sharma’s Residence",
    category: "Residential Architecture",
    image: "/images/sharma-residence.jpg",
    link: "/projects/sharma-residence",
    className: "side",
    alt: "Sharma's Residence architectural exterior concept",
  },
  {
    id: "04",
    name: "Mohanraj Residence",
    category: "Residential Interiors",
    image: "/images/mohanraj-residence.jpg",
    link: "/projects/mohanraj-residence",
    className: "small",
    alt: "Mohanraj Residence interior design concept",
  },
  {
    id: "05",
    name: "Ramkumar Residence",
    category: "Residential Interiors",
    image: "/images/ramkumar-residence.jpg",
    link: "/projects/ramkumar-residence",
    className: "small",
    alt: "Ramkumar Residence interior design concept",
  },
  {
    id: "06",
    name: "Sivachandran Residence",
    category: "Residential Interiors",
    image: "/images/sivachandran-residence.jpg",
    link: "/projects/sivachandran-residence",
    className: "small",
    alt: "Sivachandran Residence interior design concept",
  },
  {
    id: "07",
    name: "Easwaran Kovil Bridge Food Court",
    category: "Commercial Architecture",
    image: "/images/easwaran-food-court.jpg",
    link: "/projects/easwaran-kovil-bridge-food-court",
    className: "small",
    alt: "Easwaran Kovil Bridge Food Court commercial design concept",
  },
];

const FeaturedProjects = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return undefined;

    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      const headerItems = section.querySelectorAll(
        `.${styles.eyebrow}, .${styles.heading}, .${styles.accent}, .${styles.description}`
      );

      const header = section.querySelector(
        `.${styles.header}`
      );

      if (headerItems.length && header) {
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
              trigger: header,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      const cards = section.querySelectorAll(
        `.${styles.projectCard}`
      );

      const grid = section.querySelector(
        `.${styles.projectGrid}`
      );

      if (cards.length && grid) {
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
              trigger: grid,
              start: "top 84%",
              once: true,
            },
          }
        );
      }

      const footer = section.querySelector(
        `.${styles.footer}`
      );

      if (footer) {
        gsap.fromTo(
          footer,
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
              trigger: footer,
              start: "top 95%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <section
      className={styles.featured}
      id="featured-projects"
      ref={sectionRef}
    >
      <div className={styles.container}>
        {/* SECTION HEADER */}

        <div className={styles.header}>
          <div className={styles.headingWrap}>
            <div className={styles.eyebrow}>
              <span>FEATURED PROJECTS</span>
              <span className={styles.eyebrowLine} />
            </div>

            <h2 className={styles.heading}>
              Spaces That Reflect
              <br />
              Thoughtful <em>Design.</em>
            </h2>

            <span className={styles.accent} />
          </div>

          <div className={styles.description}>
            <p>
              Explore selected residential and commercial design concepts
              from VARA’s portfolio.
            </p>
          </div>
        </div>

        {/* PROJECT GRID */}

        <div className={styles.projectGrid}>
          {projects.map((project) => {
            const cardSize =
              project.className === "large"
                ? styles.projectLarge
                : project.className === "side"
                  ? styles.projectSide
                  : styles.projectSmall;

            return (
              <Link
                to={project.link}
                key={project.id}
                className={`${styles.projectCard} ${cardSize}`}
                aria-label={`View ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  className={styles.projectImage}
                  loading="lazy"
                  decoding="async"
                />

                <div className={styles.projectOverlay} />

                <span className={styles.projectNumber}>
                  {project.id}
                </span>

                <div className={styles.projectInfo}>
                  <div className={styles.projectText}>
                    <h3>{project.name}</h3>
                    <span>{project.category}</span>
                  </div>

                  <span
                    className={styles.projectArrow}
                    aria-hidden="true"
                  >
                    <ArrowUpRight strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* SECTION FOOTER */}

        <div className={styles.footer}>
          <span className={styles.footerLine} />

          <Link
            to="/projects"
            className={styles.featuredButton}
          >
            <span>Explore All Projects</span>

            <ArrowRight
              size={20}
              strokeWidth={1.6}
            />
          </Link>

          <span className={styles.footerLine} />
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
