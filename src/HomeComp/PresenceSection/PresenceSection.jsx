
import React, { useLayoutEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./PresenceSection.css";

gsap.registerPlugin(ScrollTrigger);

const locations = [
  {
    number: "01",
    name: "Coimbatore",
    landmark: "Western Tamil Nadu",
    image: "/images/coimbatore-sketch.jpg",
  },
  {
    number: "02",
    name: "Tirupur",
    landmark: "Tamil Nadu",
    image: "/images/tirupur-sketch.jpg",
  },
  {
    number: "03",
    name: "Erode",
    landmark: "Tamil Nadu",
    image: "/images/erode-sketch.jpg",
  },
  {
    number: "04",
    name: "Bangalore",
    landmark: "Karnataka",
    image: "/images/bangalore-sketch.jpg",
  },
];

const PresenceSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      const contentItems = section.querySelectorAll(
        ".vara-presence-eyebrow, .vara-presence-heading, .vara-presence-accent, .vara-presence-description"
      );

      gsap.fromTo(
        contentItems,
        {
          y: 28,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(".vara-presence-content"),
            start: "top 82%",
            once: true,
          },
        }
      );

      const visual = section.querySelector(".vara-presence-visual");
      const visualImage = visual.querySelector("img");

      gsap.fromTo(
        visual,
        {
          clipPath: "inset(0 0 0 100%)",
        },
        {
          clipPath: "inset(0 0 0 0%)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: visual,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        visualImage,
        {
          scale: 1.12,
        },
        {
          scale: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: visual,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelector(".vara-presence-image-label"),
        {
          y: 15,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.45,
          ease: "power2.out",
          scrollTrigger: {
            trigger: visual,
            start: "top 82%",
            once: true,
          },
        }
      );

      const locationCards = section.querySelectorAll(
        ".vara-location-card"
      );

      gsap.fromTo(
        locationCards,
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(".vara-presence-grid"),
            start: "top 85%",
            once: true,
          },
        }
      );

      const sketches = section.querySelectorAll(
        ".vara-location-illustration img"
      );

      gsap.fromTo(
        sketches,
        {
          scale: 1.08,
        },
        {
          scale: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section.querySelector(".vara-presence-grid"),
            start: "top 85%",
            once: true,
          },
        }
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      className="vara-presence"
      id="presence"
      ref={sectionRef}
    >
      <div className="vara-presence-container">
        <div className="vara-presence-main">
          <div className="vara-presence-content">
            <div className="vara-presence-eyebrow">
              <span>OUR PRESENCE</span>
              <span className="vara-presence-eyebrow-line" />
            </div>

            <h2 className="vara-presence-heading">
              Thoughtful Design
              <br />
              Across <em>Regions.</em>
            </h2>

            <span className="vara-presence-accent" />

            <p className="vara-presence-description">
              VARA works across key locations, bringing consistent
              design thinking, collaborative processes and
              context driven solutions to diverse projects.
            </p>
          </div>

          <div className="vara-presence-visual">
            <img
              src="/images/vara-presence.jpg"
              alt="Contemporary architecture surrounded by natural landscape"
              loading="lazy"
              decoding="async"
            />

            <div className="vara-presence-image-overlay" />

            <span className="vara-presence-image-label">
              VARA / ARCHITECTURE & INTERIORS
            </span>
          </div>
        </div>

        <div className="vara-presence-grid">
          {locations.map((location) => (
            <article
              className="vara-location-card"
              key={location.number}
            >
              <span className="vara-location-number">
                {location.number}
              </span>

              <div className="vara-location-illustration">
                <img
                  src={location.image}
                  alt={`${location.name} architectural illustration`}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="vara-location-name">
                <MapPin strokeWidth={1.5} />
                <h3>{location.name}</h3>
              </div>

              <span className="vara-location-accent" />

              <span className="vara-location-region">
                {location.landmark}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PresenceSection;
