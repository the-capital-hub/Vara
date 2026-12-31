
import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  House,
  Building2,
  Armchair,
  Layers3,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./IntroSection.css";

gsap.registerPlugin(ScrollTrigger);

const designAreas = [
  {
    icon: House,
    label: "Residential",
  },
  {
    icon: Building2,
    label: "Commercial",
  },
  {
    icon: Armchair,
    label: "Interiors",
  },
  {
    icon: Layers3,
    label: "Spatial Design",
  },
];

const IntroSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return undefined;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const context = gsap.context(() => {
      const content = section.querySelector(".vara-intro-content");
      const visual = section.querySelector(".vara-intro-visual");

      const eyebrow = section.querySelector(".vara-intro-eyebrow");
      const heading = section.querySelector(".vara-intro-heading");
      const accent = section.querySelector(".vara-intro-heading-accent");
      const lead = section.querySelector(".vara-intro-lead");

      const paragraphs = section.querySelectorAll(
        ".vara-intro-description > p:not(.vara-intro-lead)"
      );

      const button = section.querySelector(".vara-intro-button");
      const areas = section.querySelectorAll(".vara-intro-area");

      const backdrop = section.querySelector(
        ".vara-intro-image-backdrop"
      );
      const mainImage = section.querySelector(
        ".vara-intro-main-image img"
      );
      const detailImage = section.querySelector(
        ".vara-intro-detail-image img"
      );
      const mainFrame = section.querySelector(
        ".vara-intro-main-image"
      );

      if (reduceMotion) {
        gsap.set(
          [
            content,
            visual,
            eyebrow,
            heading,
            accent,
            lead,
            ...paragraphs,
            button,
            ...areas,
            backdrop,
            mainImage,
            detailImage,
          ],
          { clearProps: "all" }
        );
        return;
      }

      // Left content reveal
      const contentTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      contentTimeline
        .fromTo(
          eyebrow,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.7 }
        )
        .fromTo(
          heading,
          { autoAlpha: 0, y: 35 },
          { autoAlpha: 1, y: 0, duration: 0.9 },
          "-=0.35"
        )
        .fromTo(
          accent,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.65 },
          "-=0.45"
        )
        .fromTo(
          lead,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.65 },
          "-=0.2"
        )
        .fromTo(
          paragraphs,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.16,
          },
          "-=0.25"
        )
        .fromTo(
          button,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          "-=0.2"
        )
        .fromTo(
          areas,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.12,
          },
          "-=0.15"
        );

      // Right visual reveal
      const visualTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: visual,
          start: "top 78%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      visualTimeline
        .fromTo(
          backdrop,
          { autoAlpha: 0, scaleY: 0.7 },
          {
            autoAlpha: 1,
            scaleY: 1,
            duration: 1,
            transformOrigin: "bottom center",
          }
        )
        .fromTo(
          mainFrame,
          {
            clipPath: "inset(18% 0 18% 0)",
            autoAlpha: 0,
          },
          {
            clipPath: "inset(0% 0 0% 0)",
            autoAlpha: 1,
            duration: 1.25,
          },
          "-=0.55"
        )
        .fromTo(
          mainImage,
          { scale: 1.16 },
          { scale: 1, duration: 1.7 },
          "-=1.1"
        )
        .fromTo(
          detailImage,
          {
            autoAlpha: 0,
            x: -35,
            y: 25,
          },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 0.9,
          },
          "-=0.8"
        );

      // Subtle image movement while scrolling
      gsap.to(mainImage, {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: visual,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="vara-intro"
      id="intro"
      aria-labelledby="vara-intro-heading"
    >
      <div className="vara-intro-container">

        {/* Left Content */}
        <div className="vara-intro-content">

          <div className="vara-intro-eyebrow">
            <span>ABOUT VARA</span>
            <span className="vara-intro-eyebrow-line"></span>
          </div>

          <h2
            className="vara-intro-heading"
            id="vara-intro-heading"
          >
            Design That Connects
            <br />
            Spaces and <em>People.</em>
          </h2>

          <div className="vara-intro-heading-accent"></div>

          <div className="vara-intro-description">
            <p className="vara-intro-lead">
              VARA is an architecture, interiors and spatial design
              studio dedicated to creating meaningful environments.
            </p>

            <p>
              Our approach combines contemporary design sensibilities,
              thoughtful spatial planning, carefully selected materials
              and considered lighting to create spaces that feel both
              visually distinctive and comfortable.
            </p>
<p>
  From residential architecture to detailed interior concepts and
  <br className="vara-desktop-break" />
  commercial environments, we focus on balancing design expression
  with practical everyday needs.
</p>
          </div>

          <Link to="/about" className="vara-intro-button">
            <span>Discover Our Studio</span>
            <ArrowRight size={20} strokeWidth={1.7} />
          </Link>

          {/* Design Areas */}
          <div className="vara-intro-areas">
            {designAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div className="vara-intro-area" key={area.label}>
                  <Icon
                    className="vara-intro-area-icon"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <span>{area.label}</span>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right Image Composition */}
        <div className="vara-intro-visual">

          <div
            className="vara-intro-image-backdrop"
            aria-hidden="true"
          ></div>

          {/* Main Architectural Image */}
          <div className="vara-intro-main-image">
            <img
              src="/images/vara-intro-main.jpg"
              alt="Mohanraj Residence interior design visualisation"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Overlapping Detail Image */}
          <div className="vara-intro-detail-image">
            <img
              src="/images/vara-intro-detail.jpg"
              alt="Ramkumar Residence onyx feature wall and timber detailing"
              loading="lazy"
              decoding="async"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default IntroSection;
