
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./MaterialDesignLanguage.module.css";

gsap.registerPlugin(ScrollTrigger);

const materialPrinciples = [
  {
    number: "01",
    title: "Material Selection",
    description:
      "Carefully considered materials that respond to the character and requirements of every space.",
    icon: "layers",
  },
  {
    number: "02",
    title: "Textures & Finishes",
    description:
      "Exploring textures and finishes to create depth and a distinctive visual experience.",
    icon: "texture",
  },
  {
    number: "03",
    title: "Colour Composition",
    description:
      "Thoughtful colour combinations that bring balance and visual harmony to interiors.",
    icon: "palette",
  },
  {
    number: "04",
    title: "Visual Harmony",
    description:
      "Bringing materials, colours and details together through a considered design approach.",
    icon: "harmony",
  },
];

const materialSwatches = [
  { name: "Limestone", className: "limestone" },
  { name: "Natural Stone", className: "stone" },
  { name: "Timber", className: "timber" },
  { name: "Brass", className: "brass" },
  { name: "Textiles", className: "textiles" },
];

const MaterialIcon = ({ type }) => {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (type) {
    case "layers":
      return (
        <svg {...common}>
          <path d="M24 5 43 15 24 25 5 15 24 5Z" />
          <path d="m5 24 19 10 19-10" />
          <path d="m5 33 19 10 19-10" />
        </svg>
      );

    case "texture":
      return (
        <svg {...common}>
          <path d="M7 13h34M7 21h34M7 29h34M7 37h34" />
          <path d="M14 8v34M24 8v34M34 8v34" opacity=".45" />
        </svg>
      );

    case "palette":
      return (
        <svg {...common}>
          <path d="M24 5C13.5 5 5 13 5 23c0 11 8.5 20 19 20h4c3 0 5-2.2 5-5 0-2-1.5-3.5-3.5-4.5-2-1-1.5-4 1-4H35c5 0 8-3.5 8-8C43 12 34.5 5 24 5Z" />
          <circle cx="15" cy="19" r="2" />
          <circle cx="24" cy="13" r="2" />
          <circle cx="34" cy="19" r="2" />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <rect x="6" y="7" width="22" height="22" />
          <rect x="20" y="20" width="22" height="22" />
          <path d="M28 7h14v13M6 29v13h14" />
        </svg>
      );
  }
};

const MaterialDesignLanguage = () => {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const visualRef = useRef(null);
  const principlesRef = useRef([]);
  const swatchesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        introRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: introRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        visualRef.current,
        {
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: visualRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        principlesRef.current.filter(Boolean),
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: principlesRef.current[0],
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        swatchesRef.current.filter(Boolean),
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: swatchesRef.current[0],
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className={styles.materialSection}
      ref={sectionRef}
      aria-labelledby="material-heading"
    >
      <div className={styles.container}>
        <div className={styles.topLayout}>
          <div className={styles.intro} ref={introRef}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              <span>Material & Design Language</span>
            </div>

            <h2 className={styles.heading} id="material-heading">
              A Refined Language
              <br />
              of <em>Materials.</em>
            </h2>

            <p className={styles.description}>
              Our approach combines carefully selected materials,
              colours, textures and finishes to create spaces
              with depth and visual harmony.
            </p>

            <Link to="/about" className={styles.cta}>
              <span>Discover Our Studio</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <div className={styles.visual} ref={visualRef}>
            <img
              src="/images/vara/philosophy-materials.png"
              alt="Architectural material composition featuring natural stone, timber, brass and textured finishes"
              loading="lazy"
            />

            <div className={styles.visualCaption}>
              <span>Material Studies</span>
              <span>VARA / Architecture & Interiors</span>
            </div>
          </div>
        </div>

        <div className={styles.principlesGrid}>
          {materialPrinciples.map((item, index) => (
            <article
              className={styles.principle}
              key={item.number}
              ref={(element) => {
                principlesRef.current[index] = element;
              }}
            >
              <div className={styles.principleIcon}>
                <MaterialIcon type={item.icon} />
              </div>

              <span className={styles.principleNumber}>
                {item.number}
              </span>

              <h3>{item.title}</h3>

              <span className={styles.principleLine} />

              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.materialStrip}>
          {materialSwatches.map((material, index) => (
            <div
              className={styles.swatchItem}
              key={material.name}
              ref={(element) => {
                swatchesRef.current[index] = element;
              }}
            >
              <div
                className={`${styles.swatch} ${styles[material.className]}`}
                role="img"
                aria-label={`${material.name} texture inspired colour sample`}
              />
              <span>{material.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MaterialDesignLanguage;
