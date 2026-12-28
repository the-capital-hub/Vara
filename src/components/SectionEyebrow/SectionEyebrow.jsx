
import React, { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import "./SectionEyebrow.css";

const SectionEyebrow = ({
  children,
  className = "",
  animate = true,
}) => {
  const eyebrowRef = useRef(null);

  useLayoutEffect(() => {
    const element = eyebrowRef.current;

    if (!element || !animate) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        {
          autoAlpha: 0,
          y: 14,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
        }
      );
    }, element);

    return () => ctx.revert();
  }, [animate]);

  return (
    <div
      ref={eyebrowRef}
      className={`vara-section-eyebrow ${className}`}
    >
      <span className="vara-section-eyebrow-dot"></span>

      <span className="vara-section-eyebrow-text">
        {children}
      </span>

      <span className="vara-section-eyebrow-arrow">
        <ArrowUpRight size={15} strokeWidth={1.8} />
      </span>
    </div>
  );
};

export default SectionEyebrow;
