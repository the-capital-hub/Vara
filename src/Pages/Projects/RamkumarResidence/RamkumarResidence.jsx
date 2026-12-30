
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  X,
  Home,
  Layers3,
  Grid2X2,
  Lamp,
  Sofa,
  Utensils,
  CookingPot,
  BedDouble,
  DoorOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./RamkumarResidence.css";

const projectImages = [
  {
    src: "/images/vara/projects/ramkumar-main-02.jpg",
    title: "Foyer",
    subtitle: "Entrance View",
    category: "Foyer",
    icon: DoorOpen,
  },
  {
    src: "/images/vara/projects/ramkumar-main-04.jpg",
    title: "Living Room",
    subtitle: "Onyx Marble Feature Wall",
    category: "Living",
    icon: Sofa,
  },
  {
    src: "/images/vara/projects/ramkumar-main-06.jpg",
    title: "Living Room",
    subtitle: "Contemporary Seating",
    category: "Living",
    icon: Sofa,
  },
  {
    src: "/images/vara/projects/ramkumar-main-07.jpg",
    title: "Dining Room",
    subtitle: "Dining Interior",
    category: "Dining",
    icon: Utensils,
  },
  {
    src: "/images/vara/projects/ramkumar-main-08.jpg",
    title: "Kitchen",
    subtitle: "Modern Kitchen",
    category: "Kitchen",
    icon: CookingPot,
  },
  {
    src: "/images/vara/projects/ramkumar-main-11.jpg",
    title: "Master Bedroom",
    subtitle: "Ground Floor",
    category: "Bedrooms",
    icon: BedDouble,
  },
  {
    src: "/images/vara/projects/ramkumar-main-14.jpg",
    title: "Master Bedroom",
    subtitle: "First Floor",
    category: "Bedrooms",
    icon: BedDouble,
  },
  {
    src: "/images/vara/projects/ramkumar-bedroom4-2.jpg",
    title: "Bedroom 4",
    subtitle: "Interior Option 1",
    category: "Bedrooms",
    icon: BedDouble,
  },
];

const filters = [
  "All",
  "Foyer",
  "Living",
  "Dining",
  "Kitchen",
  "Bedrooms",
];

const highlights = [
  { icon: Layers3, title: "Onyx Marble", subtitle: "Feature Wall" },
  { icon: Grid2X2, title: "Timber", subtitle: "Detailing" },
  { icon: Lamp, title: "Warm", subtitle: "Ambient Lighting" },
  { icon: DoorOpen, title: "Refined", subtitle: "Foyer" },
  { icon: Utensils, title: "Contemporary", subtitle: "Dining" },
  { icon: CookingPot, title: "Functional", subtitle: "Kitchen" },
];

export default function RamkumarResidence() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const visibleImages = projectImages.filter(
    (image) =>
      activeFilter === "All" || image.category === activeFilter
  );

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
    document.getElementById("ramkumar-gallery")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="ramkumar-page">

      {/* HERO */}

      <section className="ramkumar-hero">
        <img
          className="ramkumar-hero-image"
          src="/images/vara/projects/ramkumar-main-04.jpg"
          alt="Ramkumar Residence living room with onyx marble feature wall"
        />

        <div className="ramkumar-hero-overlay" />

        <div className="ramkumar-hero-content">
          <motion.div
            className="ramkumar-hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="ramkumar-eyebrow">
              PROJECT 05 <span />
            </div>

            <h1>
              Ramkumar
              <br />
              Residence
            </h1>

            <h2>
              A Refined Expression of
              <br />
              Contemporary Living.
            </h2>

            <p>
              A thoughtfully designed interior that brings
              together distinctive materials, warm textures
              and carefully composed spaces.
            </p>

            <div className="ramkumar-hero-actions">
              <button onClick={scrollToGallery}>
                View Gallery <ArrowUpRight size={17} />
              </button>

              <a href="#ramkumar-story">Project Details</a>
            </div>

            <button
              className="ramkumar-scroll"
              onClick={() =>
                document
                  .getElementById("ramkumar-story")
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

      <section className="ramkumar-info-strip">
        <div className="ramkumar-info-item">
          <Sofa />
          <div>
            <strong>Project Type</strong>
            <span>Residential Interior</span>
          </div>
        </div>

        <div className="ramkumar-info-item">
          <Layers3 />
          <div>
            <strong>Design Focus</strong>
            <span>Contemporary Living</span>
          </div>
        </div>

        <div className="ramkumar-info-item">
          <Grid2X2 />
          <div>
            <strong>Key Spaces</strong>
            <span>Living, Dining, Kitchen</span>
          </div>
        </div>

        <div className="ramkumar-info-item">
          <Home />
          <div>
            <strong>Project Scope</strong>
            <span>Interior Design</span>
          </div>
        </div>
      </section>

      {/* DESIGN STORY */}

      <section
        className="ramkumar-story"
        id="ramkumar-story"
      >
        <motion.div
          className="ramkumar-story-image"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/images/vara/projects/ramkumar-main-04.jpg"
            alt="Onyx marble living room feature wall"
          />
          <span />
        </motion.div>

        <motion.div
          className="ramkumar-story-content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="ramkumar-section-label">
            THE DESIGN STORY <span />
          </div>

          <h2>
            A Contemporary
            <br />
            Home with Warm
            <br />
            and Elegant Spaces.
          </h2>

          <p>
            Ramkumar Residence brings together a rich material
            palette, statement onyx marble, refined timber
            detailing and carefully layered lighting to create
            a cohesive residential interior experience.
          </p>
        </motion.div>
      </section>

      {/* DESIGN HIGHLIGHTS */}

      <section className="ramkumar-highlights">
        <div className="ramkumar-highlights-heading">
          <h2>
            Design
            <br />
            Highlights
          </h2>
          <span />
        </div>

        <div className="ramkumar-highlights-list">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="ramkumar-highlight-item"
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
        className="ramkumar-gallery"
        id="ramkumar-gallery"
      >
        <div className="ramkumar-gallery-header">
          <h2>Project Gallery</h2>

          <div className="ramkumar-filters">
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
          className="ramkumar-gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {visibleImages.map((image) => {
              const Icon = image.icon;

              return (
                <motion.button
                  layout
                  key={image.src}
                  className="ramkumar-gallery-card"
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

                  <div className="ramkumar-gallery-caption">
                    <div>
                      <Icon size={17} />

                      <p>
                        {image.title}
                        <i />
                        {image.subtitle}
                      </p>
                    </div>

                    <span className="ramkumar-expand">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="ramkumar-gallery-count">
          Showing {visibleImages.length} of {projectImages.length} views
        </div>
      </section>

      {/* PROJECT NAVIGATION */}

      <section className="ramkumar-project-navigation">
        <a href="/projects/mohanraj-residence">
          <ArrowLeft size={18} />
          <span>Previous Project</span>
          <i />
          <strong>Mohanraj Residence</strong>
        </a>

        <a href="/projects/sivachandran-residence">
          <span>Next Project</span>
          <i />
          <strong>Sivachandran Residence</strong>
          <ArrowUpRight size={18} />
        </a>
      </section>

      {/* LIGHTBOX */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="ramkumar-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="ramkumar-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close gallery"
            >
              <X />
            </button>

            <button
              className="ramkumar-lightbox-arrow left"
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
              className="ramkumar-lightbox-content"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
              />

              <div className="ramkumar-lightbox-caption">
                <span>
                  {selectedImage.title} | {selectedImage.subtitle}
                </span>

                <span>
                  {currentIndex + 1} / {projectImages.length}
                </span>
              </div>
            </motion.div>

            <button
              className="ramkumar-lightbox-arrow right"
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
