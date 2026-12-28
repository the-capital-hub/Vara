
import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Layers3,
  MapPin,
  Leaf,
  DraftingCompass,
  ArrowRight,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./WhyVara.css";

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    number: "01",
    title: "Thoughtful",
    secondLine: "Planning",
    description:
      "Well considered layouts that enhance function, flow and everyday living.",
    icon: Layers3,
  },
  {
    number: "02",
    title: "Contextual",
    secondLine: "Design",
    description:
      "Solutions that respond to the site, surroundings and the way people use the space.",
    icon: MapPin,
  },
  {
    number: "03",
    title: "Material",
    secondLine: "Sensitivity",
    description:
      "A considered use of materials that brings warmth, character and lasting quality.",
    icon: Leaf,
  },
  {
    number: "04",
    title: "Attention",
    secondLine: "to Detail",
    description:
      "A focus on proportion, finish and overall coherence across every element.",
    icon: DraftingCompass,
  },
];

const WhyVara = () => {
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
        ".vara-approach-eyebrow, .vara-approach-heading, .vara-approach-accent, .vara-approach-description, .vara-approach-button"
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
            trigger: section.querySelector(".vara-approach-content"),
            start: "top 82%",
            once: true,
          },
        }
      );

      const visual = section.querySelector(".vara-approach-visual");
      const visualImage = section.querySelector(".vara-approach-visual > img");

      gsap.fromTo(
        visual,
        {
          clipPath: "inset(0 0 0 100%)",
        },
        {
          clipPath: "inset(0 0 0 0%)",
          duration: 1.25,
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

      const caption = section.querySelector(
        ".vara-approach-image-caption"
      );

      gsap.fromTo(
        caption,
        {
          y: 15,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: visual,
            start: "top 82%",
            once: true,
          },
        }
      );

      const cards = section.querySelectorAll(".vara-principle-card");

      gsap.fromTo(
        cards,
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(".vara-principles-grid"),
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
      className="vara-approach"
      id="why-vara"
      ref={sectionRef}
    >
      <div className="vara-approach-container">
        <div className="vara-approach-main">
          <div className="vara-approach-content">
            <div className="vara-approach-eyebrow">
              <span>THE VARA APPROACH</span>
              <span className="vara-approach-eyebrow-line" />
            </div>

            <h2 className="vara-approach-heading">
              Design With Purpose.
              <br />
              Details With <em>Meaning.</em>
            </h2>

            <span className="vara-approach-accent" />

            <p className="vara-approach-description">
              At VARA, design is a thoughtful process that balances
              functionality, context and aesthetic expression to create
              enduring and people centric spaces.
            </p>

            <Link
              to="/about"
              className="vara-approach-button"
            >
              <span>Our Design Approach</span>
              <ArrowRight size={20} strokeWidth={1.6} />
            </Link>
          </div>

          <div className="vara-approach-visual">
            <img
              src="/images/vara-design-approach.jpg"
              alt="Contemporary architectural courtyard with natural materials and landscape"
              loading="lazy"
              decoding="async"
            />

            <div className="vara-approach-image-overlay" />

            <div className="vara-approach-image-caption">
              <span>01 / DESIGN PHILOSOPHY</span>
            </div>
          </div>
        </div>

        <div className="vara-principles-grid">
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <article
                className="vara-principle-card"
                key={principle.number}
              >
                <div className="vara-principle-top">
                  <div className="vara-principle-icon">
                    <Icon strokeWidth={1.35} />
                  </div>

                  <div className="vara-principle-title-wrap">
                    <span className="vara-principle-number">
                      {principle.number}
                    </span>

                    <h3>
                      {principle.title}
                      <br />
                      {principle.secondLine}
                    </h3>

                    <span className="vara-principle-accent" />
                  </div>
                </div>

                <p>{principle.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyVara;
