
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
  Leaf,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./SivachandranResidence.css";

const projectImages = [
  {
    src: "/images/vara/projects/sivachandran-living-room.jpg",
    title: "Living Room",
    subtitle: "Planted Staircase View",
    category: "Living",
    icon: Sofa,
  },
  {
    src: "/images/vara/projects/sivachandran-dining-room.jpg",
    title: "Dining Room",
    subtitle: "Green Accents & Brass Mirror",
    category: "Dining",
    icon: Utensils,
  },
  {
    src: "/images/vara/projects/sivachandran-entry-foyer.jpg",
    title: "Entry Foyer",
    subtitle: "Entrance View",
    category: "Foyer",
    icon: DoorOpen,
  },
  {
    src: "/images/vara/projects/sivachandran-guest-bedroom.jpg",
    title: "Guest Bedroom",
    subtitle: "Contemporary Comfort",
    category: "Bedrooms",
    icon: BedDouble,
  },
  {
    src: "/images/vara/projects/sivachandran-kitchen.jpg",
    title: "Kitchen",
    subtitle: "Soft & Understated Palette",
    category: "Kitchen",
    icon: CookingPot,
  },
  {
    src: "/images/vara/projects/sivachandran-ground-floor-master-bedroom.jpg",
    title: "Ground Floor Master Bedroom",
    subtitle: "Timber Joinery",
    category: "Bedrooms",
    icon: BedDouble,
  },
  {
    src: "/images/vara/projects/sivachandran-first-floor-master-bedroom.jpg",
    title: "First Floor Master Bedroom",
    subtitle: "Textured Interior",
    category: "Bedrooms",
    icon: BedDouble,
  },
];

const filters = [
  "All",
  "Living",
  "Dining",
  "Foyer",
  "Bedrooms",
  "Kitchen",
];

const highlights = [
  { icon: Leaf, title: "Planted", subtitle: "Staircase" },
  { icon: Utensils, title: "Green Dining", subtitle: "Accents" },
  { icon: Grid2X2, title: "Brass", subtitle: "Details" },
  { icon: Layers3, title: "Textured", subtitle: "Walls" },
  { icon: DoorOpen, title: "Timber", subtitle: "Joinery" },
  { icon: Lamp, title: "Soft Kitchen", subtitle: "Palette" },
];

export default function SivachandranResidence() {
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
    document.getElementById("sivachandran-gallery")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="sivachandran-page">

      {/* HERO */}

      <section className="sivachandran-hero">
        <img
          className="sivachandran-hero-image"
          src={projectImages[0].src}
          alt="Sivachandran Residence living room with planted staircase"
        />

        <div className="sivachandran-hero-overlay" />

        <div className="sivachandran-hero-content">
          <motion.div
            className="sivachandran-hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="sivachandran-eyebrow">
              PROJECT 06 <span />
            </div>

            <h1>
              Sivachandran
              <br />
              Residence
            </h1>

            <h2>
              Thoughtful Interiors,
              <br />
              Warm Everyday Living.
            </h2>

            <p>
              A contemporary residence with layered spaces,
              natural textures and understated elegance,
              designed for comfortable modern living.
            </p>

            <div className="sivachandran-hero-actions">
              <button onClick={scrollToGallery}>
                View Gallery <ArrowUpRight size={17} />
              </button>

              <a href="#sivachandran-story">
                Project Details
              </a>
            </div>

            <button
              className="sivachandran-scroll"
              onClick={() =>
                document
                  .getElementById("sivachandran-story")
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

      <section className="sivachandran-info-strip">
        <div className="sivachandran-info-item">
          <Sofa />
          <div>
            <strong>Project Type</strong>
            <span>Residential Interior</span>
          </div>
        </div>

        <div className="sivachandran-info-item">
          <Layers3 />
          <div>
            <strong>Design Focus</strong>
            <span>Contemporary Living</span>
          </div>
        </div>

        <div className="sivachandran-info-item">
          <Grid2X2 />
          <div>
            <strong>Key Spaces</strong>
            <span>Living, Dining, Kitchen</span>
          </div>
        </div>

        <div className="sivachandran-info-item">
          <Home />
          <div>
            <strong>Project Scope</strong>
            <span>Interior Design</span>
          </div>
        </div>
      </section>

      {/* DESIGN STORY */}

      <section
        className="sivachandran-story"
        id="sivachandran-story"
      >
        <motion.div
          className="sivachandran-story-image"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={projectImages[0].src}
            alt="Living room opening onto a planted staircase"
          />
          <span />
        </motion.div>

        <motion.div
          className="sivachandran-story-content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="sivachandran-section-label">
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
            The living room opens onto a planted staircase.
            Green dining chairs and a brass toned mirror bring
            colour to the pale, textured interiors. Timber
            joinery and textured walls give the bedrooms their
            character, while the kitchen keeps the palette
            soft and understated.
          </p>
        </motion.div>
      </section>

      {/* DESIGN HIGHLIGHTS */}

      <section className="sivachandran-highlights">
        <div className="sivachandran-highlights-heading">
          <h2>
            Design
            <br />
            Highlights
          </h2>
          <span />
        </div>

        <div className="sivachandran-highlights-list">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="sivachandran-highlight-item"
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
        className="sivachandran-gallery"
        id="sivachandran-gallery"
      >
        <div className="sivachandran-gallery-header">
          <h2>Project Gallery</h2>

          <div className="sivachandran-filters">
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
          className="sivachandran-gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {visibleImages.map((image) => {
              const Icon = image.icon;

              return (
                <motion.button
                  layout
                  key={image.src}
                  className="sivachandran-gallery-card"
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

                  <div className="sivachandran-gallery-caption">
                    <div>
                      <Icon size={17} />

                      <p>
                        {image.title}
                        <i />
                        {image.subtitle}
                      </p>
                    </div>

                    <span className="sivachandran-expand">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="sivachandran-gallery-count">
          Showing {visibleImages.length} of {projectImages.length} views
        </div>
      </section>

      {/* PROJECT NAVIGATION */}

      <section className="sivachandran-project-navigation">
        <a href="/projects/ramkumar-residence">
          <ArrowLeft size={18} />
          <span>Previous Project</span>
          <i />
          <strong>Ramkumar Residence</strong>
        </a>

        <a href="/projects/easwaran-kovil-bridge-food-court">
          <span>Next Project</span>
          <i />
          <strong>Easwaran Kovil Bridge Food Court</strong>
          <ArrowUpRight size={18} />
        </a>
      </section>

      {/* LIGHTBOX */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="sivachandran-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="sivachandran-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close gallery"
            >
              <X />
            </button>

            <button
              className="sivachandran-lightbox-arrow left"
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
              className="sivachandran-lightbox-content"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
              />

              <div className="sivachandran-lightbox-caption">
                <span>
                  {selectedImage.title} | {selectedImage.subtitle}
                </span>

                <span>
                  {currentIndex + 1} / {projectImages.length}
                </span>
              </div>
            </motion.div>

            <button
              className="sivachandran-lightbox-arrow right"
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
