
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Home,
  MapPin,
  Maximize,
  CalendarDays,
  Layers3,
  PanelsTopLeft,
  Columns3,
  Lamp,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./KavithaResidence.css";

const images = [
  {
    src: "/images/vara/projects/kavitha-daylight.jpeg",
    title: "Street Elevation",
    subtitle: "Daylight",
    category: "Elevation",
    icon: Sun,
  },
  {
    src: "/images/vara/projects/kavitha-blue-hour.jpeg",
    title: "Street Elevation",
    subtitle: "Blue Hour",
    category: "Elevation",
    icon: Moon,
  },
];

const highlights = [
  {
    icon: Layers3,
    title: "Contemporary",
    subtitle: "Facade Composition",
  },
  {
    icon: Home,
    title: "Deep Roof",
    subtitle: "Overhangs",
  },
  {
    icon: PanelsTopLeft,
    title: "Glazed",
    subtitle: "Balcony Detailing",
  },
  {
    icon: Columns3,
    title: "Sculpted",
    subtitle: "Vertical Fins",
  },
  {
    icon: Layers3,
    title: "Timber toned",
    subtitle: "Soffit",
  },
  {
    icon: Lamp,
    title: "Architectural",
    subtitle: "Lighting",
  },
];

const filters = ["All", "Elevation", "Details", "Views"];

const KavithaResidence = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeFilter === "All"
      ? images
      : images.filter((image) => image.category === activeFilter);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const showNext = () => {
    const currentIndex = images.findIndex(
      (image) => image.src === selectedImage?.src
    );

    setSelectedImage(images[(currentIndex + 1) % images.length]);
  };

  const showPrevious = () => {
    const currentIndex = images.findIndex(
      (image) => image.src === selectedImage?.src
    );

    setSelectedImage(
      images[(currentIndex - 1 + images.length) % images.length]
    );
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  const scrollToGallery = () => {
    document.getElementById("kavitha-gallery")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="kavitha-page">

      {/* HERO */}

      <section className="kavitha-hero">
        <div className="kavitha-hero-image">
          <img
            src="/images/vara/projects/kavitha-blue-hour.jpeg"
            alt="Kavitha Residence architectural exterior at blue hour"
          />
        </div>

        <div className="kavitha-hero-overlay" />

        <div className="kavitha-hero-content">
          <motion.div
            className="kavitha-hero-copy"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="kavitha-eyebrow">
              <span>PROJECT 02</span>
              <i />
            </div>

            <h1>
              Kavitha
              <br />
              Residence
            </h1>

            <p className="kavitha-hero-subtitle">
              Modern Elegance,
              <br />
              Warm and Welcoming.
            </p>

            <p className="kavitha-hero-description">
              A contemporary residential elevation defined by
              clean architectural lines, natural textures and
              thoughtfully integrated lighting.
            </p>

            <div className="kavitha-hero-actions">
              <button onClick={scrollToGallery} className="kavitha-btn-primary">
                View Gallery <ArrowUpRight size={17} />
              </button>

              <a href="#kavitha-story" className="kavitha-btn-outline">
                Project Details
              </a>
            </div>

            <button
              className="kavitha-scroll"
              onClick={() =>
                document.getElementById("kavitha-story")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              <span className="kavitha-scroll-icon">↓</span>
              Scroll to Explore
            </button>
          </motion.div>
        </div>
      </section>

      {/* PROJECT INFORMATION */}

      <section className="kavitha-info-strip">
        <div className="kavitha-info-item">
          <Home />
          <div>
            <strong>Project Type</strong>
            <span>Residential Exterior</span>
          </div>
        </div>

        <div className="kavitha-info-item">
          <MapPin />
          <div>
            <strong>Project</strong>
            <span>Kavitha Residence</span>
          </div>
        </div>

        <div className="kavitha-info-item">
          <Maximize />
          <div>
            <strong>Design Focus</strong>
            <span>Contemporary Facade</span>
          </div>
        </div>

        <div className="kavitha-info-item">
          <CalendarDays />
          <div>
            <strong>Visual Studies</strong>
            <span>Daylight & Blue Hour</span>
          </div>
        </div>
      </section>

      {/* DESIGN STORY */}

      <section className="kavitha-story" id="kavitha-story">
        <motion.div
          className="kavitha-story-image"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/images/vara/projects/kavitha-daylight.jpeg"
            alt="Daylight architectural view of Kavitha Residence"
          />
          <span className="kavitha-image-accent" />
        </motion.div>

        <motion.div
          className="kavitha-story-content"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="kavitha-section-label">
            THE DESIGN STORY <span />
          </div>

          <h2>
            A Modern Family
            <br />
            Residence with a
            <br />
            Timeless Appeal.
          </h2>

          <p>
            A contemporary residential elevation defined by
            clean proportions, a deep roof overhang, a glazed
            balcony, sculpted vertical fins and a warm
            timber toned soffit with integrated lighting.
          </p>
        </motion.div>
      </section>

      {/* DESIGN HIGHLIGHTS */}

      <section className="kavitha-highlights">
        <div className="kavitha-highlights-heading">
          <h2>
            Design
            <br />
            Highlights
          </h2>
          <span />
        </div>

        <div className="kavitha-highlights-list">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="kavitha-highlight-item"
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Icon />
                <p>
                  {item.title}
                  <br />
                  {item.subtitle}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PROJECT GALLERY */}

      <section className="kavitha-gallery" id="kavitha-gallery">
        <div className="kavitha-gallery-header">
          <h2>Project Gallery</h2>

          <div className="kavitha-gallery-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter ? "active" : ""
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="kavitha-gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image) => {
              const Icon = image.icon;

              return (
                <motion.button
                  layout
                  key={image.src}
                  className="kavitha-gallery-card"
                  onClick={() => openLightbox(image)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  <img src={image.src} alt={`${image.title} ${image.subtitle}`} />

                  <div className="kavitha-gallery-caption">
                    <div>
                      <Icon size={17} />
                      <span>
                        {image.title} <i /> {image.subtitle}
                      </span>
                    </div>

                    <span className="kavitha-gallery-expand">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredImages.length === 0 && (
          <div className="kavitha-gallery-empty">
            More project visuals will be added here.
          </div>
        )}

        <div className="kavitha-gallery-dots">
          <span className="active" />
          <span />
          <span />
          <span />
        </div>
      </section>

      {/* PROJECT NAVIGATION */}

      <section className="kavitha-project-navigation">
        <a href="/projects">
          <ArrowLeft size={18} />
          <span>All Projects</span>
        </a>

        <a href="/projects/sharma-residence">
          <span>Next Project</span>
          <i />
          <strong>Sharma’s Residence</strong>
          <ArrowUpRight size={18} />
        </a>
      </section>

      {/* LIGHTBOX */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="kavitha-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              className="kavitha-lightbox-close"
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              <X />
            </button>

            <button
              className="kavitha-lightbox-arrow left"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>

            <motion.div
              className="kavitha-lightbox-content"
              key={selectedImage.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedImage.src} alt={selectedImage.title} />

              <div className="kavitha-lightbox-caption">
                <span>
                  {selectedImage.title} | {selectedImage.subtitle}
                </span>
                <span>
                  {images.findIndex(
                    (image) => image.src === selectedImage.src
                  ) + 1}{" "}
                  / {images.length}
                </span>
              </div>
            </motion.div>

            <button
              className="kavitha-lightbox-arrow right"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
};

export default KavithaResidence;
