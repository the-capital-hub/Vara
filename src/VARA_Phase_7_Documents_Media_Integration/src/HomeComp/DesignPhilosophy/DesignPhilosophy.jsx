
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./DesignPhilosophy.module.css";

gsap.registerPlugin(ScrollTrigger);

const philosophyItems = [
  {
    number: "01",
    title: "Thoughtful Planning",
    description:
      "Understanding how people interact with spaces and organising them to support their needs.",
    image: "/images/vara/philosophy-planning.png",
    alt: "Architectural planning drawings and layout details",
    icon: "planning",
  },
  {
    number: "02",
    title: "Material Expression",
    description:
      "Exploring textures, finishes, colours and materials to create depth and visual harmony.",
    image: "/images/vara/philosophy-materials.png",
    alt: "Natural stone, timber and architectural material samples",
    icon: "materials",
  },
  {
    number: "03",
    title: "Everyday Experience",
    description:
      "Considering natural light, artificial lighting, circulation and comfort in every design concept.",
    image: "/images/vara/philosophy-light.png",
    alt: "Natural daylight creating patterns across an architectural interior",
    icon: "experience",
  },
];

const PhilosophyIcon = ({ type }) => {
  if (type === "planning") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="5" y="12" width="27" height="27" stroke="currentColor" strokeWidth="1.5" />
        <rect x="16" y="5" width="27" height="27" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (type === "materials") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 5L43 15L24 25L5 15L24 5Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 24L24 34L43 24" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 33L24 43L43 33" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M24 2V10M24 38V46M2 24H10M38 24H46M8.4 8.4L14 14M34 34L39.6 39.6M39.6 8.4L34 14M14 34L8.4 39.6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
};

const DesignPhilosophy = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const contentRef = useRef(null);
  const mainImageRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [headingRef.current, contentRef.current],
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        mainImageRef.current,
        {
          clipPath: "inset(0 0 100% 0)",
          opacity: 0.6,
        },
        {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: mainImageRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        {
          y: 45,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current[0],
            start: "top 88%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className={styles.philosophySection}
      ref={sectionRef}
      id="design-philosophy"
      aria-labelledby="philosophy-heading"
    >
      <div className={styles.container}>
        <div className={styles.topLayout}>
          <div className={styles.introContent}>
            <div className={styles.sectionLabel}>
              <span className={styles.labelLine} />
              <span>Our Design Philosophy</span>
            </div>

            <div ref={headingRef}>
              <h2 id="philosophy-heading" className={styles.heading}>
                Simplicity.
                <br />
                Functionality.
                <br />
                <em>Character.</em>
              </h2>
            </div>

            <div className={styles.descriptionWrap} ref={contentRef}>
              <p className={styles.description}>
                At VARA, we believe that the best spaces are those where
                every element has a purpose.
              </p>

              <p className={styles.descriptionSecondary}>
                Our design philosophy brings together thoughtful planning,
                material expression and everyday experience.
              </p>

              <Link to="/about" className={styles.approachLink}>
                <span>Discover Our Studio</span>
                <span className={styles.linkArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className={styles.mainVisual} ref={mainImageRef}>
            <img
              src="/images/vara/philosophy-main.png"
              alt="Contemporary interior with natural materials and considered lighting"
              loading="lazy"
            />
            <div className={styles.imageCaption}>
              <span>VARA</span>
              <span>Architecture / Interiors / Spatial Design</span>
            </div>
          </div>
        </div>

        <div className={styles.pillarsGrid}>
          {philosophyItems.map((item, index) => (
            <article
              className={styles.pillar}
              key={item.number}
              ref={(element) => {
                cardsRef.current[index] = element;
              }}
            >
              <div className={styles.pillarImage}>
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                />
                <span className={styles.pillarNumber}>{item.number}</span>
              </div>

              <div className={styles.pillarContent}>
                <div className={styles.pillarIcon}>
                  <PhilosophyIcon type={item.icon} />
                </div>

                <h3>{item.title}</h3>

                <span className={styles.pillarRule} />

                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignPhilosophy;
