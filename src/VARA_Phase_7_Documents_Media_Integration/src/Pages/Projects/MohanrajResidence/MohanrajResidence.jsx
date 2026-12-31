
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  X,
  Home,
  Layers3,
  Grid2X2,
  Camera,
  Lamp,
  PanelsTopLeft,
  Columns3,
  Sofa,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./MohanrajResidence.css";

const images = [
  {
    src: "/images/vara/projects/mohanraj-living-room-view-1.jpg",
    title: "Living Room",
    subtitle: "Feature Wall",
    category: "Living",
    icon: Sofa,
  },
  {
    src: "/images/vara/projects/mohanraj-living-room-view-2.jpg",
    title: "Living Room",
    subtitle: "Seating & Display",
    category: "Living",
    icon: Sofa,
  },
  {
    src: "/images/vara/projects/mohanraj-staircase-view.jpg",
    title: "Staircase",
    subtitle: "Display Shelving",
    category: "Details",
    icon: Layers3,
  },
  {
    src: "/images/vara/projects/mohanraj-ceiling-view.jpg",
    title: "Ceiling",
    subtitle: "Timber Detail",
    category: "Ceiling",
    icon: Lamp,
  },
];

const filters = ["All", "Living", "Details", "Ceiling"];

const highlights = [
  { icon: PanelsTopLeft, title: "Curved", subtitle: "Feature Wall" },
  { icon: Lamp, title: "Warm", subtitle: "Cove Lighting" },
  { icon: Grid2X2, title: "Natural", subtitle: "Stone Finish" },
  { icon: Columns3, title: "Custom", subtitle: "Display Shelving" },
  { icon: Layers3, title: "Timber", subtitle: "Ceiling Detail" },
  { icon: Lamp, title: "Layered", subtitle: "Lighting" },
];

export default function MohanrajResidence() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const visibleImages = images.filter((image) => {
    return activeFilter === "All" || image.category === activeFilter;
  });

  const currentIndex = images.findIndex(
    (image) => image.src === selectedImage?.src
  );

  const showNext = () => {
    setSelectedImage(images[(currentIndex + 1) % images.length]);
  };

  const showPrevious = () => {
    setSelectedImage(
      images[(currentIndex - 1 + images.length) % images.length]
    );
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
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
    document.getElementById("mohanraj-gallery")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="mohanraj-page">

      {/* HERO */}

      <section className="mohanraj-hero">
        <img
          className="mohanraj-hero-image"
          src={images[0].src}
          alt="Mohanraj Residence contemporary living room"
        />

        <div className="mohanraj-hero-overlay" />

        <div className="mohanraj-hero-content">
          <motion.div
            className="mohanraj-hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mohanraj-eyebrow">
              PROJECT 04 <span />
            </div>

            <h1>
              Mohanraj
              <br />
              Residence
            </h1>

            <h2>Warm Contemporary Living.</h2>

            <p>
              Thoughtfully composed interiors that blend warm
              materials, integrated lighting and refined detailing
              to create a comfortable and elegant living space.
            </p>

            <div className="mohanraj-hero-actions">
              <button onClick={scrollToGallery}>
                View Gallery <ArrowUpRight size={17} />
              </button>

              <a href="#mohanraj-story">Project Details</a>
            </div>

            <button
              className="mohanraj-scroll"
              onClick={() =>
                document.getElementById("mohanraj-story")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              <span>↓</span>
              Scroll to Explore
            </button>
          </motion.div>
        </div>
      </section>

      {/* PROJECT INFORMATION */}

      <section className="mohanraj-info-strip">
        <div className="mohanraj-info-item">
          <Sofa />
          <div>
            <strong>Project Type</strong>
            <span>Residential Interior</span>
          </div>
        </div>

        <div className="mohanraj-info-item">
          <Layers3 />
          <div>
            <strong>Design Focus</strong>
            <span>Contemporary Living</span>
          </div>
        </div>

        <div className="mohanraj-info-item">
          <Grid2X2 />
          <div>
            <strong>Key Space</strong>
            <span>Living Room</span>
          </div>
        </div>

        <div className="mohanraj-info-item">
          <Camera />
          <div>
            <strong>Visual Studies</strong>
            <span>Interior Views</span>
          </div>
        </div>
      </section>

      {/* DESIGN STORY */}

      <section className="mohanraj-story" id="mohanraj-story">
        <motion.div
          className="mohanraj-story-image"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={images[1].src}
            alt="Mohanraj Residence living room interior"
          />
          <span />
        </motion.div>

        <motion.div
          className="mohanraj-story-content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mohanraj-section-label">
            THE DESIGN STORY <span />
          </div>

          <h2>
            A Calm, Layered
            <br />
            Expression of
            <br />
            Modern Living.
          </h2>

          <p>
            Mohanraj Residence showcases a warm and contemporary
            interior language, where natural materials, integrated
            lighting and refined detailing come together to create
            a cohesive and inviting living space.
          </p>
        </motion.div>
      </section>

      {/* DESIGN HIGHLIGHTS */}

      <section className="mohanraj-highlights">
        <div className="mohanraj-highlights-heading">
          <h2>
            Design
            <br />
            Highlights
          </h2>
          <span />
        </div>

        <div className="mohanraj-highlights-list">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="mohanraj-highlight-item"
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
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

      <section className="mohanraj-gallery" id="mohanraj-gallery">
        <div className="mohanraj-gallery-header">
          <h2>Project Gallery</h2>

          <div className="mohanraj-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mohanraj-gallery-grid">
          <AnimatePresence mode="popLayout">
            {visibleImages.map((image) => {
              const Icon = image.icon;

              return (
                <motion.button
                  layout
                  key={image.src}
                  className="mohanraj-gallery-card"
                  onClick={() => setSelectedImage(image)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  <img src={image.src} alt={`${image.title} ${image.subtitle}`} />

                  <div className="mohanraj-gallery-caption">
                    <div>
                      <Icon size={17} />

                      <p>
                        {image.title} <i /> {image.subtitle}
                      </p>
                    </div>

                    <span className="mohanraj-expand">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mohanraj-gallery-count">
          Showing {visibleImages.length} of {images.length} views
        </div>
      </section>

      {/* PROJECT NAVIGATION */}

      <section className="mohanraj-project-navigation">
        <a href="/projects/sharma-residence">
          <ArrowLeft size={18} />
          <span>Previous Project</span>
          <i />
          <strong>Sharma’s Residence</strong>
        </a>

        <a href="/projects/ramkumar-residence">
          <span>Next Project</span>
          <i />
          <strong>Ramkumar Residence</strong>
          <ArrowUpRight size={18} />
        </a>
      </section>

      {/* IMAGE LIGHTBOX */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="mohanraj-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="mohanraj-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close gallery"
            >
              <X />
            </button>

            <button
              className="mohanraj-lightbox-arrow left"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>

            <motion.div
              key={selectedImage.src}
              className="mohanraj-lightbox-content"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedImage.src} alt={selectedImage.title} />

              <div className="mohanraj-lightbox-caption">
                <span>
                  {selectedImage.title} | {selectedImage.subtitle}
                </span>

                <span>
                  {currentIndex + 1} / {images.length}
                </span>
              </div>
            </motion.div>

            <button
              className="mohanraj-lightbox-arrow right"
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
}
