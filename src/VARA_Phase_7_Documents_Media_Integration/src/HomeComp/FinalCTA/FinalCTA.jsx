
import React, { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./FinalCTA.module.css";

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
      const content = section.querySelector(`.${styles.content}`);
      const eyebrow = section.querySelector(`.${styles.eyebrow}`);
      const heading = section.querySelector(`.${styles.heading}`);
      const headingLine = section.querySelector(`.${styles.headingLine}`);
      const description = section.querySelector(`.${styles.description}`);
      const button = section.querySelector(`.${styles.button}`);

      const arch = section.querySelector(`.${styles.archShape}`);
      const frame = section.querySelector(`.${styles.imageFrame}`);
      const imageWrapper = section.querySelector(
        `.${styles.imageWrapper}`
      );

      const contentItems = [
        eyebrow,
        heading,
        headingLine,
        description,
        button,
      ].filter(Boolean);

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

      if (arch) {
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
      }

      if (frame) {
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
      }

      if (imageWrapper) {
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
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.finalCta} ref={sectionRef}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span>LET’S COLLABORATE</span>
            <span className={styles.eyebrowLine} />
          </div>

          <h2 className={styles.heading}>
            Have a Space
            <br />
            in <span>Mind?</span>
          </h2>

          <div className={styles.headingLine} />

          <p className={styles.description}>
            Whether it’s a home, workspace or a larger development,
            we’d be glad to understand your vision and explore
            how VARA can bring it to life.
          </p>

          <a
            href="https://wa.me/919585051952"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.button}
            aria-label="Discuss your project with VARA on WhatsApp"
          >
            <MessageCircle className={styles.whatsappIcon} />

            <span>Discuss Your Project</span>

            <ArrowUpRight className={styles.arrow} />
          </a>
        </div>

        <div className={styles.visual}>
          <div
            className={styles.archShape}
            aria-hidden="true"
          />

          <div
            className={styles.imageFrame}
            aria-hidden="true"
          />

          <div className={styles.imageWrapper}>
            <img
              src="/images/vara-final-cta.png"
              alt="Contemporary architectural residence designed with natural materials"
              className={styles.image}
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
