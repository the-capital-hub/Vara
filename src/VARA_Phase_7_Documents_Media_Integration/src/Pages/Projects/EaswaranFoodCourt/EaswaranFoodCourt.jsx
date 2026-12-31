
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  X,
  Store,
  Layers3,
  Grid2X2,
  Waves,
  Utensils,
  Trees,
  Building2,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./EaswaranFoodCourt.css";

const projectImages = [
  {
    src: "/images/vara/projects/easwaran-view-1-daylight-canal.jpg",
    title: "View 1",
    subtitle: "Canal Side Perspective (Daylight)",
    category: "Waterfront",
    time: "Daylight",
    icon: Waves,
  },
  {
    src: "/images/vara/projects/easwaran-view-2-daylight-front.jpg",
    title: "View 2",
    subtitle: "Front Elevation (Daylight)",
    category: "Daylight",
    time: "Daylight",
    icon: Building2,
  },
  {
    src: "/images/vara/projects/easwaran-view-3-blue-hour-canal.jpg",
    title: "View 3",
    subtitle: "Canal Side Perspective (Blue Hour)",
    category: "Waterfront",
    time: "Blue Hour",
    icon: Waves,
  },
  {
    src: "/images/vara/projects/easwaran-view-4-blue-hour-front.jpg",
    title: "View 4",
    subtitle: "Front Elevation (Blue Hour)",
    category: "Blue Hour",
    time: "Blue Hour",
    icon: Building2,
  },
];

const filters = ["All", "Daylight", "Blue Hour", "Waterfront"];

const highlights = [
  { icon: Layers3, title: "Two Level", subtitle: "Food Court" },
  { icon: Waves, title: "Waterfront", subtitle: "Setting" },
  { icon: Utensils, title: "Open Dining", subtitle: "Terraces" },
  { icon: Building2, title: "Contemporary", subtitle: "Structure" },
  { icon: Grid2X2, title: "Glass", subtitle: "Frontage" },
  { icon: Trees, title: "Landscaped", subtitle: "Promenade" },
];

export default function EaswaranFoodCourt() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const visibleImages = projectImages.filter((image) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Waterfront") {
      return image.category === "Waterfront";
    }
    return image.time === activeFilter;
  });

  const currentIndex = projectImages.findIndex(
    (image) => image.src === selectedImage?.src
  );

  const showNext = () => {
    setSelectedImage(
      projectImages[(currentIndex + 1) % projectImages.length]
    );
  };

  const showPrevious = () => {
    setSelectedImage(
      projectImages[
        (currentIndex - 1 + projectImages.length) %
          projectImages.length
      ]
    );
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedImage((current) => {
          const index = projectImages.findIndex(
            (image) => image.src === current?.src
          );
          return projectImages[(index + 1) % projectImages.length];
        });
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((current) => {
          const index = projectImages.findIndex(
            (image) => image.src === current?.src
          );
          return projectImages[
            (index - 1 + projectImages.length) %
              projectImages.length
          ];
        });
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  const scrollToGallery = () => {
    document.getElementById("easwaran-gallery")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="easwaran-page">

      {/* HERO */}

      <section className="easwaran-hero">
        <img
          className="easwaran-hero-image"
          src={projectImages[0].src}
          alt="Easwaran Kovil Bridge Food Court canal side exterior view"
        />

        <div className="easwaran-hero-overlay" />

        <div className="easwaran-hero-content">
          <motion.div
            className="easwaran-hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="easwaran-eyebrow">
              PROJECT 07 <span />
            </div>

            <h1>
              Easwaran Kovil
              <br />
              Bridge Food Court
            </h1>

            <h2>
              A Contemporary
              <br />
              Destination by the Water.
            </h2>

            <p>
              A two level food court designed for vibrant
              and open dining experiences, set alongside
              a landscaped waterfront promenade.
            </p>

            <div className="easwaran-hero-actions">
              <button onClick={scrollToGallery}>
                View Gallery <ArrowUpRight size={17} />
              </button>

              <a href="#easwaran-story">
                Project Details
              </a>
            </div>

            <button
              className="easwaran-scroll"
              onClick={() =>
                document
                  .getElementById("easwaran-story")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>↓</span>
              Scroll to Explore
            </button>
          </motion.div>
        </div>
      </section>

      {/* PROJECT INFORMATION */}

      <section className="easwaran-info-strip">
        <div className="easwaran-info-item">
          <Store />
          <div>
            <strong>Project Type</strong>
            <span>Commercial Architecture</span>
          </div>
        </div>

        <div className="easwaran-info-item">
          <Layers3 />
          <div>
            <strong>Design Focus</strong>
            <span>Food Court & Public Space</span>
          </div>
        </div>

        <div className="easwaran-info-item">
          <Grid2X2 />
          <div>
            <strong>Key Elements</strong>
            <span>Two Level Dining / Waterfront</span>
          </div>
        </div>

        <div className="easwaran-info-item">
          <Building2 />
          <div>
            <strong>Project Scope</strong>
            <span>Exterior Design</span>
          </div>
        </div>
      </section>

      {/* DESIGN STORY */}

      <section
        className="easwaran-story"
        id="easwaran-story"
      >
        <motion.div
          className="easwaran-story-image"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={projectImages[1].src}
            alt="Two level food court front elevation in daylight"
          />
          <span />
        </motion.div>

        <motion.div
          className="easwaran-story-content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="easwaran-section-label">
            THE DESIGN STORY <span />
          </div>

          <h2>
            Architecture That
            <br />
            Connects Dining
            <br />
            and Public Space.
          </h2>

          <p>
            A contemporary two level food court that brings
            together diverse food experiences, open dining
            terraces and a landscaped waterfront setting
            to create a lively and welcoming public destination.
          </p>
        </motion.div>
      </section>

      {/* DESIGN HIGHLIGHTS */}

      <section className="easwaran-highlights">
        <div className="easwaran-highlights-heading">
          <h2>
            Design
            <br />
            Highlights
          </h2>
          <span />
        </div>

        <div className="easwaran-highlights-list">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="easwaran-highlight-item"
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

      <section
        className="easwaran-gallery"
        id="easwaran-gallery"
      >
        <div className="easwaran-gallery-header">
          <h2>Project Gallery</h2>

          <div className="easwaran-filters">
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

        <motion.div
          layout
          className="easwaran-gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {visibleImages.map((image) => {
              const Icon = image.icon;

              return (
                <motion.button
                  layout
                  key={image.src}
                  className="easwaran-gallery-card"
                  onClick={() => setSelectedImage(image)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  <img
                    src={image.src}
                    alt={`${image.title} ${image.subtitle}`}
                    loading="lazy"
                  />

                  <div className="easwaran-gallery-caption">
                    <div>
                      <Icon size={17} />

                      <p>
                        {image.title}
                        <i />
                        {image.subtitle}
                      </p>
                    </div>

                    <span className="easwaran-expand">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="easwaran-gallery-count">
          Showing {visibleImages.length} of {projectImages.length} views
        </div>
      </section>

      {/* PROJECT NAVIGATION */}

      <section className="easwaran-project-navigation">
        <a href="/projects/sivachandran-residence">
          <ArrowLeft size={18} />
          <span>Previous Project</span>
          <i />
          <strong>Sivachandran Residence</strong>
        </a>

        <a href="/projects">
          <span>Back to Projects</span>
          <ArrowUpRight size={18} />
        </a>
      </section>

      {/* LIGHTBOX */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="easwaran-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="easwaran-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close gallery"
            >
              <X />
            </button>

            <button
              className="easwaran-lightbox-arrow left"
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
              className="easwaran-lightbox-content"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
              />

              <div className="easwaran-lightbox-caption">
                <span>
                  {selectedImage.title} | {selectedImage.subtitle}
                </span>

                <span>
                  {currentIndex + 1} / {projectImages.length}
                </span>
              </div>
            </motion.div>

            <button
              className="easwaran-lightbox-arrow right"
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
