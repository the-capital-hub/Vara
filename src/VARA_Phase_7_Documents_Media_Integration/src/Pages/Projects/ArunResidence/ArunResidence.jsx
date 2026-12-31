
import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  Layers3,
  PanelsTopLeft,
  Columns3,
  MoveUpRight,
  Lamp,
  X,
} from "lucide-react";
import styles from "./ArunResidence.module.css";

const IMAGES = {
  daylight: "/images/vara/projects/arun-daylight.jpeg",
  blueHour: "/images/vara/projects/arun-blue-hour.jpeg",
};

const highlights = [
  { icon: Layers3, title: "Contemporary", subtitle: "Facade Composition" },
  { icon: PanelsTopLeft, title: "Deep Roof", subtitle: "Overhangs" },
  { icon: Columns3, title: "Glazed", subtitle: "Balcony Detailing" },
  { icon: MoveUpRight, title: "Sculpted", subtitle: "Vertical Fins" },
  { icon: Layers3, title: "Timber Toned", subtitle: "Soffit" },
  { icon: Lamp, title: "Architectural", subtitle: "Lighting" },
];

const galleryItems = [
  {
    id: 1,
    image: IMAGES.daylight,
    title: "Street Elevation",
    subtitle: "Daylight",
    type: "Elevation",
    icon: Sun,
  },
  {
    id: 2,
    image: IMAGES.blueHour,
    title: "Street Elevation",
    subtitle: "Blue Hour",
    type: "Elevation",
    icon: Moon,
  },
];

const filters = ["All", "Elevation", "Details", "Views"];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const ArunResidence = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const visibleGallery = galleryItems.filter(
    (item) => activeFilter === "All" || item.type === activeFilter
  );

  const openLightbox = useCallback((item) => {
    setSelectedImage(item);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const showNextImage = useCallback(() => {
    setSelectedImage((current) => {
      if (!current) return null;

      const currentIndex = galleryItems.findIndex(
        (item) => item.id === current.id
      );

      return galleryItems[(currentIndex + 1) % galleryItems.length];
    });
  }, []);

  const showPreviousImage = useCallback(() => {
    setSelectedImage((current) => {
      if (!current) return null;

      const currentIndex = galleryItems.findIndex(
        (item) => item.id === current.id
      );

      return galleryItems[
        (currentIndex - 1 + galleryItems.length) % galleryItems.length
      ];
    });
  }, []);

  // Keyboard navigation and background scroll lock

  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNextImage();
      if (event.key === "ArrowLeft") showPreviousImage();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [
    selectedImage,
    closeLightbox,
    showNextImage,
    showPreviousImage,
  ]);

  return (
    <main className={styles["arun-page"]}>
      {/* HERO */}

      <section className={styles["arun-hero"]}>
        <div className={styles["arun-hero-image"]}>
          <img
            src={IMAGES.blueHour}
            alt="Arun's Residence exterior at blue hour"
            fetchPriority="high"
          />
        </div>

        <div className={styles["arun-hero-shade"]} />

        <motion.div
          className={styles["arun-hero-content"]}
          initial="hidden"
          animate="visible"
          variants={reveal}
        >
          <span
            className={`${styles["arun-eyebrow"]} ${styles["arun-eyebrow-light"]}`}
          >
            PROJECT 01 <i />
          </span>

          <h1>
            Arun’s
            <br />
            Residence
          </h1>

          <h2>
            Contemporary Living,
            <br />
            Thoughtfully Designed.
          </h2>

          <p>
            A contemporary residential elevation composed of deep roof
            overhangs, a glazed balcony, sculpted vertical fins and a
            warm timber toned soffit.
          </p>

          <div className={styles["arun-hero-actions"]}>
            <a
              href="#arun-gallery"
              className={`${styles["arun-btn"]} ${styles["arun-btn-gold"]}`}
            >
              View Gallery <ArrowUpRight size={16} />
            </a>

            <a
              href="#arun-story"
              className={`${styles["arun-btn"]} ${styles["arun-btn-outline"]}`}
            >
              Project Details
            </a>
          </div>
        </motion.div>

        <a href="#arun-story" className={styles["arun-scroll"]}>
          <span className={styles["arun-scroll-icon"]}>↓</span>
          Scroll to Explore
        </a>
      </section>

      {/* PROJECT FACTS */}

      <section className={styles["arun-facts"]}>
        <div className={styles["arun-fact"]}>
          <Layers3 />
          <div>
            <span>Project Type</span>
            <strong>Residential Exterior</strong>
          </div>
        </div>

        <div className={styles["arun-fact"]}>
          <PanelsTopLeft />
          <div>
            <span>Design Language</span>
            <strong>Contemporary Architecture</strong>
          </div>
        </div>

        <div className={styles["arun-fact"]}>
          <Columns3 />
          <div>
            <span>Facade Elements</span>
            <strong>Layered Architectural Details</strong>
          </div>
        </div>

        <div className={styles["arun-fact"]}>
          <Sun />
          <div>
            <span>Visual Study</span>
            <strong>Daylight & Blue Hour</strong>
          </div>
        </div>
      </section>

      {/* DESIGN STORY */}

      <section className={styles["arun-story"]} id="arun-story">
        <motion.div
          className={styles["arun-story-visual"]}
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles["arun-story-image"]}>
            <img
              src={IMAGES.daylight}
              alt="Arun Residence facade in daylight"
              loading="lazy"
            />
          </div>
          <span className={styles["arun-story-accent"]} />
        </motion.div>

        <motion.div
          className={styles["arun-story-copy"]}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
        >
          <span className={styles["arun-eyebrow"]}>
            THE DESIGN STORY <i />
          </span>

          <h2>
            A Modern Family
            <br />
            Residence with a
            <br />
            Timeless Appeal.
          </h2>

          <p>
            Arun's Residence explores a contemporary architectural
            language through clean proportions, layered facade elements
            and carefully selected materials.
          </p>

          <p>
            Deep roof overhangs, a glazed balcony and sculpted vertical
            fins create an interesting architectural composition.
            A warm timber toned soffit adds contrast and character
            to the exterior.
          </p>

          <a
            href="#arun-highlights"
            className={styles["arun-story-link"]}
          >
            EXPLORE DESIGN DETAILS <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </section>

      {/* DESIGN HIGHLIGHTS */}

      <section
        className={styles["arun-highlights"]}
        id="arun-highlights"
      >
        <div className={styles["arun-highlight-title"]}>
          <h2>
            Design
            <br />
            Highlights
          </h2>
          <span />
        </div>

        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className={styles["arun-highlight"]}
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
            >
              <div className={styles["arun-highlight-icon"]}>
                <Icon />
              </div>
              <strong>{item.title}</strong>
              <span>{item.subtitle}</span>
            </motion.div>
          );
        })}
      </section>

      {/* FUNCTIONAL PROJECT GALLERY */}

      <section
        className={styles["arun-gallery"]}
        id="arun-gallery"
      >
        <div className={styles["arun-gallery-heading"]}>
          <h2>Project Gallery</h2>

          <div className={styles["arun-gallery-filters"]}>
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={
                  activeFilter === filter ? styles.active : ""
                }
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {visibleGallery.length > 0 ? (
            <motion.div
              key={activeFilter}
              className={styles["arun-gallery-grid"]}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {visibleGallery.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.figure
                    className={styles["arun-gallery-card"]}
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.1,
                    }}
                  >
                    <button
                      type="button"
                      className={styles["arun-gallery-trigger"]}
                      onClick={() => openLightbox(item)}
                      aria-label={`Open ${item.title} ${item.subtitle} image`}
                    >
                      <div className={styles["arun-gallery-image"]}>
                        <img
                          src={item.image}
                          alt={`Arun Residence ${item.title} ${item.subtitle}`}
                          loading="lazy"
                        />

                        <span className={styles["arun-gallery-open"]}>
                          <ArrowUpRight />
                        </span>
                      </div>
                    </button>

                    <figcaption>
                      <Icon />
                      <span>{item.title}</span>
                      <b>|</b>
                      <strong>{item.subtitle}</strong>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter}
              className={styles["arun-gallery-empty"]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Layers3 size={28} />

              <h3>More Visuals Coming Soon</h3>

              <p>
                Additional {activeFilter.toLowerCase()} renders
                will be added to this project gallery.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={styles["arun-gallery-pagination"]}>
          <span className={activeFilter === "All" ? styles.active : ""} />
          <span
            className={
              activeFilter === "Elevation" ? styles.active : ""
            }
          />
          <span
            className={
              activeFilter === "Details" ? styles.active : ""
            }
          />
          <span
            className={
              activeFilter === "Views" ? styles.active : ""
            }
          />
        </div>
      </section>

      {/* FULL SCREEN IMAGE LIGHTBOX */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className={styles["arun-lightbox"]}
            role="dialog"
            aria-modal="true"
            aria-label="Project image preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className={styles["arun-lightbox-close"]}
              onClick={closeLightbox}
              aria-label="Close image preview"
            >
              <X size={25} />
            </button>

            <button
              type="button"
              className={`${styles["arun-lightbox-arrow"]} ${styles["arun-lightbox-prev"]}`}
              onClick={(event) => {
                event.stopPropagation();
                showPreviousImage();
              }}
              aria-label="Previous image"
            >
              <ArrowLeft />
            </button>

            <motion.div
              key={selectedImage.id}
              className={styles["arun-lightbox-content"]}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedImage.image}
                alt={`Arun Residence ${selectedImage.subtitle}`}
              />

              <div className={styles["arun-lightbox-caption"]}>
                <span>{selectedImage.title}</span>
                <strong>{selectedImage.subtitle}</strong>
              </div>
            </motion.div>

            <button
              type="button"
              className={`${styles["arun-lightbox-arrow"]} ${styles["arun-lightbox-next"]}`}
              onClick={(event) => {
                event.stopPropagation();
                showNextImage();
              }}
              aria-label="Next image"
            >
              <ArrowRight />
            </button>

            <span className={styles["arun-lightbox-counter"]}>
              {galleryItems.findIndex(
                (item) => item.id === selectedImage.id
              ) + 1}
              {" / "}
              {galleryItems.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PROJECT NAVIGATION */}

      <section className={styles["arun-project-navigation"]}>
        <a
          href="/projects"
          className={styles["arun-prev-project"]}
        >
          <ArrowLeft />
          <span>All Projects</span>
        </a>

        <a
          href="/projects/kavitha-residence"
          className={styles["arun-next-project"]}
        >
          <span>
            Next Project <b>|</b> Kavitha Residence
          </span>
          <ArrowRight />
        </a>
      </section>
    </main>
  );
};

export default ArunResidence;
