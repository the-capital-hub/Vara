
import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  House,
  Sofa,
  Layers3,
  Building2,
  Box,
  ArrowUpRight,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ServicesSection.module.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Residential",
    secondLine: "Architecture",
    icon: House,
    image: "/images/vara-service-residential.jpg",
    link: "/services#residential-architecture",
    alt: "Contemporary residential architectural design",
  },
  {
    number: "02",
    title: "Interior",
    secondLine: "Design",
    icon: Sofa,
    image: "/images/vara-service-interior.jpg",
    link: "/services#interior-design",
    alt: "Contemporary home interior design",
  },
  {
    number: "03",
    title: "Spatial",
    secondLine: "Planning",
    icon: Layers3,
    image: "/images/vara-service-planning.jpg",
    link: "/services#spatial-planning",
    alt: "Architectural floor plan and spatial layout",
  },
  {
    number: "04",
    title: "Commercial",
    secondLine: "Space Concepts",
    icon: Building2,
    image: "/images/vara-service-commercial.jpg",
    link: "/services#commercial-design",
    alt: "Contemporary commercial interior concept",
  },
  {
    number: "05",
    title: "3D Design",
    secondLine: "Visualisation",
    icon: Box,
    image: "/images/vara-service-visualisation.jpg",
    link: "/services#3d-visualisation",
    alt: "Architectural 3D design visualisation",
  },
];

const ServicesSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      const introItems = section.querySelectorAll(
        `.${styles.eyebrow},
         .${styles.heading},
         .${styles.headingAccent},
         .${styles.description}`
      );

      gsap.fromTo(
        introItems,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(`.${styles.top}`),
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll(`.${styles.serviceCard}`),
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(`.${styles.grid}`),
            start: "top 85%",
            once: true,
          },
        }
      );

      const bottom = section.querySelector(`.${styles.bottom}`);

      if (bottom) {
        gsap.fromTo(
          bottom,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bottom,
              start: "top 95%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      className={styles.services}
      id="services"
      ref={sectionRef}
    >
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.intro}>
            <div className={styles.eyebrow}>
              <span>OUR SERVICES</span>
              <span className={styles.eyebrowLine} />
            </div>

            <h2 className={styles.heading}>
              Thoughtful Design. Meaningful{" "}
              <em>Spaces.</em>
            </h2>

            <span className={styles.headingAccent} />

            <p className={styles.description}>
              We offer design-led solutions that respond to the unique
              character, requirements and aspirations of every project.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                to={service.link}
                className={styles.serviceCard}
                key={service.number}
                aria-label={`Explore ${service.title} ${service.secondLine}`}
              >
                <img
                  className={styles.serviceImage}
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                />

                <div className={styles.serviceOverlay} />

                <div className={styles.serviceContent}>
                  <div className={styles.serviceIcon}>
                    <Icon strokeWidth={1.35} />
                  </div>

                  <span className={styles.serviceDivider} />

                  <h3 className={styles.serviceTitle}>
                    <span>{service.title}</span>
                    <span>{service.secondLine}</span>
                  </h3>

                  <div
                    className={styles.serviceArrow}
                    aria-hidden="true"
                  >
                    <ArrowUpRight strokeWidth={1.5} />
                  </div>
                </div>

                <span className={styles.serviceNumber}>
                  {service.number}
                </span>
              </Link>
            );
          })}
        </div>

        <div className={styles.bottom}>
          <span>DESIGN / PLANNING / VISUALISATION</span>

          <Link
            to="/services"
            className={styles.viewAll}
          >
            <span>View All Services</span>
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
