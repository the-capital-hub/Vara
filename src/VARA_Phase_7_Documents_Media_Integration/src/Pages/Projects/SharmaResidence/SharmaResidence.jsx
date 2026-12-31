
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Home,
  Layers3,
  PanelsTopLeft,
  Columns3,
  Leaf,
  Lamp,
  Armchair,
  Utensils,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./SharmaResidence.css";

const projectImages = [
  {
    src: "/images/vara/projects/sharma-exterior-view-1.jpg",
    title: "Exterior View",
    subtitle: "Daylight",
    category: "Exterior",
    icon: "sun",
  },
  {
    src: "/images/vara/projects/sharma-exterior-view-2.jpg",
    title: "Exterior View",
    subtitle: "Blue Hour",
    category: "Exterior",
    icon: "moon",
  },
  {
    src: "/images/vara/projects/sharma-interior-view-1.jpg",
    title: "Living Room",
    subtitle: "Interior View",
    category: "Interior",
    icon: "living",
  },
  {
    src: "/images/vara/projects/sharma-interior-view-2.jpg",
    title: "Living & Dining",
    subtitle: "Interior View",
    category: "Interior",
    icon: "dining",
  },
];

const filters = ["All", "Exterior", "Interior", "Living", "Dining"];

const highlights = [
  { icon: Layers3, title: "Layered", subtitle: "Facade Design" },
  { icon: Columns3, title: "Vertical", subtitle: "Timber Fins" },
  { icon: PanelsTopLeft, title: "Glass", subtitle: "Balcony" },
  { icon: Leaf, title: "Integrated", subtitle: "Greenery" },
  { icon: Lamp, title: "Warm", subtitle: "Ambient Lighting" },
  { icon: Home, title: "Sculptural", subtitle: "Staircase" },
];

const SharmaResidence = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const visibleImages = projectImages.filter((image) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Living") return image.title === "Living Room";
    if (activeFilter === "Dining") return image.title === "Living & Dining";
    return image.category === activeFilter;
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
        (currentIndex - 1 + projectImages.length) % projectImages.length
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
    document.getElementById("sharma-gallery")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="sharma-page">

      {/* HERO */}

      <section className="sharma-hero">
        <img
          className="sharma-hero-image"
          src={projectImages[1].src}
          alt="Sharma family residence exterior at blue hour"
        />

        <div className="sharma-hero-overlay" />

        <div className="sharma-hero-content">
          <motion.div
            className="sharma-hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="sharma-eyebrow">
              PROJECT <span />
            </div>

            <h1>
              Sharma’s
              <br />
              Residence
            </h1>

            <h2>
              A Contemporary Family Home
              <br />
              with Timeless Character.
            </h2>

            <p>
              A thoughtfully designed residence that brings
              together a distinctive exterior expression and
              warm, refined interior spaces.
            </p>

            <div className="sharma-hero-actions">
              <button onClick={scrollToGallery}>
                View Gallery <ArrowUpRight size={17} />
              </button>

              <a href="#sharma-story">Project Details</a>
            </div>

            <button
              className="sharma-scroll"
              onClick={() =>
                document.getElementById("sharma-story")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              <span>↓</span> Scroll to Explore
            </button>
          </motion.div>
        </div>
      </section>

      {/* PROJECT INFORMATION */}

      <section className="sharma-info-strip">
        <div className="sharma-info-item">
          <Home />
          <div>
            <strong>Exterior View</strong>
            <span>Contemporary Facade</span>
          </div>
        </div>

        <div className="sharma-info-item">
          <Layers3 />
          <div>
            <strong>Interior View</strong>
            <span>Living & Dining</span>
          </div>
        </div>

        <div className="sharma-info-item">
          <Columns3 />
          <div>
            <strong>Design Focus</strong>
            <span>Modern & Functional</span>
          </div>
        </div>

        <div className="sharma-info-item">
          <Armchair />
          <div>
            <strong>Spaces</strong>
            <span>Family Living</span>
          </div>
        </div>
      </section>

      {/* DESIGN STORY */}

      <section className="sharma-story" id="sharma-story">
        <motion.div
          className="sharma-story-image"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={projectImages[2].src}
            alt="Interior living room design of Sharma Residence"
          />
          <span />
        </motion.div>

        <motion.div
          className="sharma-story-content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="sharma-section-label">
            THE DESIGN STORY <span />
          </div>

          <h2>
            A Contemporary
            <br />
            Residence for
            <br />
            Modern Family Living.
          </h2>

          <p>
            Sharma’s Residence brings together a distinctive
            exterior composition and thoughtfully designed
            interior spaces. Layered facade elements, vertical
            timber detailing and integrated greenery complement
            a warm interior palette, creating a cohesive
            residential design experience.
          </p>
        </motion.div>
      </section>

      {/* DESIGN HIGHLIGHTS */}

      <section className="sharma-highlights">
        <div className="sharma-highlights-heading">
          <h2>
            Design
            <br />
            Highlights
          </h2>
          <span />
        </div>

        <div className="sharma-highlights-list">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="sharma-highlight-item"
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

      {/* GALLERY */}

      <section className="sharma-gallery" id="sharma-gallery">
        <div className="sharma-gallery-header">
          <h2>Project Gallery</h2>

          <div className="sharma-filters">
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

        <motion.div layout className="sharma-gallery-grid">
          <AnimatePresence mode="popLayout">
            {visibleImages.map((image) => (
              <motion.button
                layout
                key={image.src}
                className="sharma-gallery-card"
                onClick={() => setSelectedImage(image)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <img src={image.src} alt={`${image.title} ${image.subtitle}`} />

                <div className="sharma-gallery-caption">
                  <div>
                    {image.icon === "sun" && <span>☼</span>}
                    {image.icon === "moon" && <span>☾</span>}
                    {image.icon === "living" && <Armchair size={17} />}
                    {image.icon === "dining" && <Utensils size={17} />}

                    <p>
                      {image.title} <i /> {image.subtitle}
                    </p>
                  </div>

                  <span className="sharma-expand">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="sharma-gallery-count">
          Showing {visibleImages.length} of {projectImages.length} views
        </div>
      </section>

      {/* PROJECT NAVIGATION */}

      <section className="sharma-project-navigation">
        <a href="/projects/kavitha-residence">
          <ArrowLeft size={18} />
          <span>Kavitha Residence</span>
        </a>

        <a href="/projects/mohanraj-residence">
          <span>Next Project</span>
          <i />
          <strong>Mohanraj Residence</strong>
          <ArrowUpRight size={18} />
        </a>
      </section>

      {/* LIGHTBOX */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="sharma-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="sharma-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              <X />
            </button>

            <button
              className="sharma-lightbox-arrow left"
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
              className="sharma-lightbox-content"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedImage.src} alt={selectedImage.title} />

              <div className="sharma-lightbox-caption">
                <span>
                  {selectedImage.title} | {selectedImage.subtitle}
                </span>
                <span>
                  {currentIndex + 1} / {projectImages.length}
                </span>
              </div>
            </motion.div>

            <button
              className="sharma-lightbox-arrow right"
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

export default SharmaResidence;
