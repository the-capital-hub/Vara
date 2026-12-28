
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
import "./ServicesSection.css";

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
        ".vara-services-eyebrow, .vara-services-heading, .vara-services-heading-accent, .vara-services-description"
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
            trigger: section.querySelector(".vara-services-top"),
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll(".vara-service-card"),
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(".vara-services-grid"),
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelector(".vara-services-bottom"),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section.querySelector(".vara-services-bottom"),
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
      className="vara-services"
      id="services"
      ref={sectionRef}
    >
      <div className="vara-services-container">
        <div className="vara-services-top">
          <div className="vara-services-intro">
            <div className="vara-services-eyebrow">
              <span>OUR SERVICES</span>
              <span className="vara-services-eyebrow-line" />
            </div>

            <h2 className="vara-services-heading">
              Thoughtful Design. Meaningful{" "}
              <em>Spaces.</em>
            </h2>

            <span className="vara-services-heading-accent" />

            <p className="vara-services-description">
              We offer design-led solutions that respond to the unique
              character, requirements and aspirations of every project.
            </p>
          </div>
        </div>

        <div className="vara-services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                to={service.link}
                className="vara-service-card"
                key={service.number}
                aria-label={`Explore ${service.title} ${service.secondLine}`}
              >
                <img
                  className="vara-service-image"
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                />

                <div className="vara-service-overlay" />

                <div className="vara-service-content">
                  <div className="vara-service-icon">
                    <Icon strokeWidth={1.35} />
                  </div>

                  <span className="vara-service-divider" />

                  <h3 className="vara-service-title">
                    <span>{service.title}</span>
                    <span>{service.secondLine}</span>
                  </h3>

                  <div className="vara-service-arrow" aria-hidden="true">
                    <ArrowUpRight strokeWidth={1.5} />
                  </div>
                </div>

                <span className="vara-service-number">
                  {service.number}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="vara-services-bottom">
          <span>DESIGN / PLANNING / VISUALISATION</span>

          <Link to="/services" className="vara-services-view-all">
            <span>View All Services</span>
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
