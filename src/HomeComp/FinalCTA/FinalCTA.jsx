
import React, { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./FinalCTA.css";

gsap.registerPlugin(ScrollTrigger);

const FinalCTA = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motionPreference.matches) return;

    const ctx = gsap.context(() => {
      const content = section.querySelector(".vara-cta-content");
      const eyebrow = section.querySelector(".vara-cta-eyebrow");
      const heading = section.querySelector(".vara-cta-heading");
      const headingLine = section.querySelector(".vara-cta-heading-line");
      const description = section.querySelector(".vara-cta-description");
      const button = section.querySelector(".vara-cta-button");

      const arch = section.querySelector(".vara-cta-arch-shape");
      const frame = section.querySelector(".vara-cta-image-frame");
      const imageWrapper = section.querySelector(
        ".vara-cta-image-wrapper"
      );

      const contentItems = [
        eyebrow,
        heading,
        headingLine,
        description,
        button,
      ];

      gsap.fromTo(
        contentItems,
        {
          autoAlpha: 0,
          y: 30,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: content,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        arch,
        {
          autoAlpha: 0,
          x: -35,
        },
        {
          autoAlpha: 1,
          x: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        frame,
        {
          autoAlpha: 0,
          x: 25,
          y: -15,
        },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 1,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        imageWrapper,
        {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          autoAlpha: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 1.35,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        headingLine,
        {
          scaleX: 0,
          transformOrigin: "left center",
        },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingLine,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="vara-final-cta" ref={sectionRef}>
      <div className="vara-cta-container">

        {/* Left Content */}
        <div className="vara-cta-content">

          <div className="vara-cta-eyebrow">
            <span>LET’S COLLABORATE</span>
            <span className="vara-cta-eyebrow-line"></span>
          </div>

          <h2 className="vara-cta-heading">
            Have a Space
            <br />
            in <span>Mind?</span>
          </h2>

          <div className="vara-cta-heading-line"></div>

          <p className="vara-cta-description">
            Whether it’s a home, workspace or a larger development,
            we’d be glad to understand your vision and explore
            how VARA can bring it to life.
          </p>

          <a
            href="https://wa.me/919585051952"
            target="_blank"
            rel="noopener noreferrer"
            className="vara-cta-button"
            aria-label="Discuss your project with VARA on WhatsApp"
          >
            <MessageCircle className="vara-cta-whatsapp-icon" />

            <span>Discuss Your Project</span>

            <ArrowUpRight className="vara-cta-arrow" />
          </a>

        </div>

        {/* Right Image */}
        <div className="vara-cta-visual">

          <div
            className="vara-cta-arch-shape"
            aria-hidden="true"
          ></div>

          <div
            className="vara-cta-image-frame"
            aria-hidden="true"
          ></div>

          <div className="vara-cta-image-wrapper">
            <img
              src="/images/vara-final-cta.png"
              alt="Contemporary architectural residence designed with natural materials"
              className="vara-cta-image"
              loading="lazy"
              decoding="async"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default FinalCTA;
