
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { gsap } from "gsap";
import "./Hero.css";

const slides = [
  {
    id: 1,
    eyebrow: "ARCHITECTURE  |  INTERIORS  |  SPATIAL DESIGN",
    title: "Spaces Shaped",
    highlight: "With Intent.",
    description:
      "Thoughtfully designed architecture, interiors and spatial experiences that bring together aesthetics, functionality and everyday comfort.",
  },
  {
    id: 2,
    eyebrow: "DESIGN THAT CONNECTS SPACES AND PEOPLE",
    title: "Design That",
    highlight: "Feels Like Home.",
    description:
      "Thoughtfully designed architecture, interiors and spatial experiences that bring together aesthetics, functionality and everyday comfort.",
  },
  {
    id: 3,
    eyebrow: "THOUGHTFUL DESIGN. MEANINGFUL SPACES.",
    title: "Every Detail",
    highlight: "Has Purpose.",
    description:
      "Thoughtfully designed architecture, interiors and spatial experiences that bring together aesthetics, functionality and everyday comfort.",
  },
];

const AUTOPLAY_DELAY = 6000;

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const videoRef = useRef(null);
  const autoplayRef = useRef(null);
  const touchStartX = useRef(null);

  const currentSlide = slides[activeSlide];

  const nextSlide = useCallback(() => {
    setActiveSlide((previous) => (previous + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide(
      (previous) => (previous - 1 + slides.length) % slides.length
    );
  }, []);

  const goToSlide = useCallback((index) => {
    setActiveSlide(index);
  }, []);

  // Background video playback and accessibility.
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return undefined;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleMotionPreference = () => {
      if (motionPreference.matches) {
        video.pause();
        video.currentTime = 0;
      } else if (!document.hidden) {
        video.play().catch(() => {
          // Browser autoplay restrictions are handled gracefully.
        });
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else if (!motionPreference.matches) {
        video.play().catch(() => {});
      }
    };

    handleMotionPreference();

    motionPreference.addEventListener?.(
      "change",
      handleMotionPreference
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      motionPreference.removeEventListener?.(
        "change",
        handleMotionPreference
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      video.pause();
    };
  }, []);

  // Text slide autoplay.
  useEffect(() => {
    if (isPaused) return undefined;

    autoplayRef.current = window.setInterval(() => {
      setActiveSlide((previous) => (previous + 1) % slides.length);
    }, AUTOPLAY_DELAY);

    return () => {
      window.clearInterval(autoplayRef.current);
    };
  }, [isPaused, activeSlide]);

  // Entrance and slide-change animations.
  useLayoutEffect(() => {
    if (!contentRef.current) return undefined;

    const context = gsap.context(() => {
      const eyebrow = contentRef.current.querySelector(
        ".vara-hero-eyebrow"
      );

      const headingLines = contentRef.current.querySelectorAll(
        ".vara-hero-heading-line"
      );

      const description = contentRef.current.querySelector(
        ".vara-hero-description"
      );

      const actions = contentRef.current.querySelectorAll(
        ".vara-hero-actions .vara-btn"
      );

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(
          [eyebrow, ...headingLines, description, ...actions],
          { clearProps: "all" }
        );
        return;
      }

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .fromTo(
          eyebrow,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.65 }
        )
        .fromTo(
          headingLines,
          { autoAlpha: 0, y: 42, rotateX: -12 },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 0.85,
            stagger: 0.13,
          },
          "-=0.3"
        )
        .fromTo(
          description,
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          actions,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.12,
          },
          "-=0.35"
        );
    }, contentRef);

    return () => context.revert();
  }, [activeSlide]);

  // Pause text autoplay when browser tab is hidden.
  useEffect(() => {
    const handleVisibility = () => {
      setIsPaused(document.hidden);
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, []);

  // Keyboard navigation.
  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") nextSlide();
    if (event.key === "ArrowLeft") prevSlide();
  };

  // Touch swipe navigation.
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const difference =
      touchStartX.current - event.changedTouches[0].clientX;

    if (Math.abs(difference) > 55) {
      difference > 0 ? nextSlide() : prevSlide();
    }

    touchStartX.current = null;
  };

  return (
    <section
      ref={heroRef}
      className="vara-hero"
      id="top"
      aria-label="VARA introduction"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Cinematic Background Video */}
      <div className="vara-hero-background" aria-hidden="true">
        <video
          ref={videoRef}
          className="vara-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/vara-hero-01.png"
          disablePictureInPicture
        >
          <source
            src="/videos/video1.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Background Overlays */}
      <div className="vara-hero-overlay" aria-hidden="true" />
      <div className="vara-hero-grain" aria-hidden="true" />

      {/* Main Content */}
      <div className="vara-hero-container">
        <div
          className="vara-hero-content"
          ref={contentRef}
          key={currentSlide.id}
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="vara-hero-eyebrow">
            <span>{currentSlide.eyebrow}</span>
          </div>

          <h1 className="vara-hero-heading">
            <span className="vara-hero-heading-line">
              {currentSlide.title}
            </span>

            <span className="vara-hero-heading-line vara-hero-highlight">
              {currentSlide.highlight}
            </span>
          </h1>

          <p className="vara-hero-description">
            {currentSlide.description}
          </p>

          <div className="vara-hero-actions">
            <Link to="/projects" className="vara-btn vara-btn-primary">
              <span>Explore Our Projects</span>
              <ArrowRight aria-hidden="true" size={19} />
            </Link>

            <a
              href="https://wa.me/919585051952"
              target="_blank"
              rel="noopener noreferrer"
              className="vara-btn vara-btn-outline"
            >
              <span>Discuss Your Project</span>
              <ArrowRight aria-hidden="true" size={19} />
            </a>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="vara-hero-bottom">
          <div
            className="vara-hero-pagination"
            role="group"
            aria-label="Choose hero slide"
          >
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`vara-slide-number ${
                  activeSlide === index ? "active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-pressed={activeSlide === index}
              >
                <span>0{index + 1}</span>
                <span className="vara-slide-progress" />
              </button>
            ))}
          </div>

          <div className="vara-hero-arrows">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft size={21} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight size={21} />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#intro"
        className="vara-scroll-indicator"
        aria-label="Scroll to introduction section"
      >
        <span>SCROLL</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
};

export default Hero;
