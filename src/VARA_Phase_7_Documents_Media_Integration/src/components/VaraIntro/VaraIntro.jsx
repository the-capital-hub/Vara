
import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./VaraIntro.css";

const INTRO_KEY = "vara_intro_completed";

const VaraIntro = ({ children }) => {
  const introRef = useRef(null);
  const timelineRef = useRef(null);

  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(INTRO_KEY) !== "true";
    } catch {
      return true;
    }
  });

  const completeIntro = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, "true");
    } catch {
      // Continue if session storage is unavailable.
    }

    setVisible(false);
  };

  const skipIntro = () => {
    timelineRef.current?.kill();
    completeIntro();
  };

  useLayoutEffect(() => {
    const root = introRef.current;

    if (!visible || !root) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      completeIntro();
      document.body.style.overflow = previousOverflow;
      return undefined;
    }

    const context = gsap.context(() => {
      const drawLines = (selector) => {
        root.querySelectorAll(selector).forEach((path) => {
          if (typeof path.getTotalLength !== "function") return;

          const length = path.getTotalLength();

          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });
      };

      drawLines(".vara-intro-plan-line");
      drawLines(".vara-intro-wire-line");

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        onComplete: completeIntro,
      });

      timelineRef.current = timeline;

      // 01. Opening statement
      timeline
        .to(".vara-intro-opening", {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
        })
        .to(
          ".vara-intro-opening-rule",
          {
            scaleX: 1,
            duration: 0.65,
          },
          "-=0.35"
        )
        .to({}, { duration: 0.45 })

        // 02. Floor plan
        .to(".vara-intro-opening", {
          autoAlpha: 0,
          y: -18,
          duration: 0.4,
        })
        .to(
          ".vara-intro-plan-scene",
          {
            autoAlpha: 1,
            duration: 0.35,
          },
          "<"
        )
        .to(".vara-intro-plan-line", {
          strokeDashoffset: 0,
          duration: 1.25,
          stagger: 0.045,
          ease: "power2.inOut",
        })
        .fromTo(
          ".vara-intro-plan-caption",
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.45 },
          "-=0.45"
        )
        .to({}, { duration: 0.3 })

        // 03. Wireframe
        .to(".vara-intro-plan-scene", {
          autoAlpha: 0,
          scale: 0.94,
          duration: 0.5,
          ease: "power2.inOut",
        })
        .to(
          ".vara-intro-wire-scene",
          {
            autoAlpha: 1,
            duration: 0.4,
          },
          "<"
        )
        .to(".vara-intro-wire-line", {
          strokeDashoffset: 0,
          duration: 1.15,
          stagger: 0.035,
          ease: "power2.inOut",
        })
        .fromTo(
          ".vara-intro-wire-caption",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.45 },
          "-=0.4"
        )
        .to({}, { duration: 0.3 })

        // 04. Architecture reveal
        .to(".vara-intro-wire-scene", {
          autoAlpha: 0,
          scale: 1.04,
          duration: 0.5,
          ease: "power2.inOut",
        })
        .to(
          ".vara-intro-building-scene",
          {
            autoAlpha: 1,
            duration: 0.45,
          },
          "<"
        )
        .fromTo(
          ".vara-intro-building-image",
          { scale: 1.16 },
          {
            scale: 1,
            duration: 1.6,
            ease: "power2.out",
          },
          "<"
        )
        .fromTo(
          ".vara-intro-building-copy",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.65 },
          "-=0.7"
        )
        .to({}, { duration: 0.35 })

        // 05. Brand reveal
        .to(".vara-intro-building-scene", {
          autoAlpha: 0,
          scale: 1.03,
          duration: 0.55,
          ease: "power2.inOut",
        })
        .to(
          ".vara-intro-brand-scene",
          {
            autoAlpha: 1,
            duration: 0.45,
          },
          "<"
        )
        .fromTo(
          ".vara-intro-logo",
          {
            autoAlpha: 0,
            y: 22,
            clipPath: "inset(100% 0 0 0)",
          },
          {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0% 0 0 0)",
            duration: 1,
            ease: "power3.out",
          },
          "-=0.1"
        )
        .fromTo(
          ".vara-intro-logo-caption",
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.65 },
          "-=0.45"
        )
        .to(
          ".vara-intro-brand-rule",
          {
            scaleX: 1,
            duration: 0.65,
          },
          "-=0.35"
        )
        .to({}, { duration: 0.65 })

        // 06. Reveal homepage
        .to(".vara-intro-brand-content", {
          autoAlpha: 0,
          scale: 0.96,
          duration: 0.5,
          ease: "power2.inOut",
        })
        .to(
          root,
          {
            yPercent: -100,
            duration: 1,
            ease: "power4.inOut",
          },
          "-=0.05"
        );
    }, root);

    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      context.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  return (
    <>
      {children}

      {visible && (
        <div
          ref={introRef}
          className="vara-cinematic-intro"
          role="status"
          aria-label="Introducing VARA"
        >
          <div className="vara-intro-paper" />
          <div className="vara-intro-grain" />
          <div className="vara-intro-light" />

          {/* Opening */}
          <div className="vara-intro-opening">
            <span className="vara-intro-kicker">
              ARCHITECTURE · INTERIORS · SPATIAL DESIGN
            </span>

            <h1>
              Spaces Shaped
              <br />
              With <em>Intent.</em>
            </h1>

            <span className="vara-intro-opening-rule" />

            <p>DESIGNING SPACES THAT FEEL LIKE THEY BELONG</p>
          </div>

          {/* Floor Plan */}
          <div className="vara-intro-scene vara-intro-plan-scene">
            <div className="vara-intro-scene-heading">
              <span>01</span>
              <span>THE FIRST LINE</span>
            </div>

            <svg
              viewBox="0 0 760 480"
              className="vara-intro-plan-svg"
              fill="none"
              aria-hidden="true"
            >
              <g className="vara-intro-plan-guides">
                <path d="M80 55H680 M80 425H680" />
                <path d="M110 30V450 M650 30V450" />
                <path d="M80 110H680 M80 370H680" />
                <path d="M150 55V425 M610 55V425" />
              </g>

              <g className="vara-intro-plan-walls">
                <path className="vara-intro-plan-line" d="M155 100H605V380H155V100Z" />
                <path className="vara-intro-plan-line" d="M155 100H335V225H155" />
                <path className="vara-intro-plan-line" d="M335 100V160H465V100" />
                <path className="vara-intro-plan-line" d="M465 100V250H605" />
                <path className="vara-intro-plan-line" d="M335 225V380" />
                <path className="vara-intro-plan-line" d="M335 285H465V380" />
                <path className="vara-intro-plan-line" d="M155 285H245V380" />
                <path className="vara-intro-plan-line" d="M245 285V225" />
                <path className="vara-intro-plan-line" d="M465 250V225" />
                <path className="vara-intro-plan-line" d="M155 170H215" />
                <path className="vara-intro-plan-line" d="M510 100V155" />
                <path className="vara-intro-plan-line" d="M365 320H430" />
              </g>

              <g className="vara-intro-plan-details">
                <path className="vara-intro-plan-line" d="M155 225A60 60 0 0 1 215 285" />
                <path className="vara-intro-plan-line" d="M465 250A50 50 0 0 1 515 300" />
                <path className="vara-intro-plan-line" d="M245 285A45 45 0 0 1 290 330" />
              </g>
            </svg>

            <span className="vara-intro-plan-caption">
              EVERY SPACE BEGINS WITH AN IDEA
            </span>
          </div>

          {/* Wireframe */}
          <div className="vara-intro-scene vara-intro-wire-scene">
            <div className="vara-intro-scene-heading">
              <span>02</span>
              <span>FORM & STRUCTURE</span>
            </div>

            <svg
              viewBox="0 0 900 520"
              className="vara-intro-wire-svg"
              fill="none"
              aria-hidden="true"
            >
              <g className="vara-intro-wire-guides">
                <path d="M75 435L450 490L825 435" />
                <path d="M450 35V490" />
                <path d="M110 400L450 455L790 400" />
              </g>

              <g className="vara-intro-wire-structure">
                <path className="vara-intro-wire-line" d="M190 315L450 205L710 315L450 425L190 315Z" />
                <path className="vara-intro-wire-line" d="M190 315V185L450 75L710 185V315" />
                <path className="vara-intro-wire-line" d="M450 75V205" />
                <path className="vara-intro-wire-line" d="M190 185L450 295L710 185" />
                <path className="vara-intro-wire-line" d="M450 205V425" />
                <path className="vara-intro-wire-line" d="M275 150V350" />
                <path className="vara-intro-wire-line" d="M625 150V350" />
                <path className="vara-intro-wire-line" d="M275 150L535 40L795 150" />
                <path className="vara-intro-wire-line" d="M275 150L535 260L795 150" />
                <path className="vara-intro-wire-line" d="M535 40V260" />
                <path className="vara-intro-wire-line" d="M275 350L535 460L795 350" />
                <path className="vara-intro-wire-line" d="M795 150V350" />
              </g>

              <g className="vara-intro-wire-details">
                <path className="vara-intro-wire-line" d="M320 260V180L450 125L580 180V260" />
                <path className="vara-intro-wire-line" d="M320 260L450 315L580 260" />
                <path className="vara-intro-wire-line" d="M450 125V315" />
              </g>
            </svg>

            <span className="vara-intro-wire-caption">
              IDEAS TAKE FORM
            </span>
          </div>

          {/* Architecture */}
          <div className="vara-intro-scene vara-intro-building-scene">
            <img
              src="/images/vara-intro-building.png"
              alt=""
              className="vara-intro-building-image"
              fetchPriority="high"
            />

            <div className="vara-intro-building-shade" />

            <div className="vara-intro-building-copy">
              <span>THOUGHTFULLY DESIGNED</span>
              <span className="vara-intro-building-copy-rule" />
            </div>
          </div>

          {/* Brand */}
          <div className="vara-intro-scene vara-intro-brand-scene">
            <div className="vara-intro-brand-content">
              <span className="vara-intro-brand-overline">
                A DESIGN STUDIO
              </span>

              <img
                src="/images/vara-logo.png"
                alt="VARA"
                className="vara-intro-logo"
              />

              <span className="vara-intro-logo-caption">
                ARCHITECTURE · INTERIORS · SPATIAL DESIGN
              </span>

              <span className="vara-intro-brand-rule" />
            </div>
          </div>

          <button
            type="button"
            className="vara-intro-skip"
            onClick={skipIntro}
          >
            SKIP INTRO <span>↗</span>
          </button>
        </div>
      )}
    </>
  );
};

export default VaraIntro;
