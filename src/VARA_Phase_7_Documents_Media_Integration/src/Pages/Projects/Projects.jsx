
import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Layers3,
  House,
  Building2,
} from "lucide-react";
import styles from "./Projects.module.css";

const projects = [
  {
    id: "01",
    name: "Arun’s Residence",
    category: "Residential Architecture",
    type: "Residential Exterior",
    slug: "/projects/arun-residence",
    image: "/images/vara/projects/residential-exterior/arun-residence/arun-residence-portfolio-view-01.jpeg",
    description: "A contemporary residential elevation composed of deep roof overhangs, a glazed balcony, sculpted vertical fins and a warm timber-toned soffit.",
  },
  {
    id: "02",
    name: "Kavitha Residence",
    category: "Residential Architecture",
    type: "Residential Exterior",
    slug: "/projects/kavitha-residence",
    image: "/images/vara/projects/residential-exterior/kavitha-residence/kavitha-residence-portfolio-view-01.jpeg",
    description: "A restrained residential elevation featuring pale horizontal framing, a shaded parking bay and a screened upper-level balcony.",
  },
  {
    id: "03",
    name: "Sharma’s Residence",
    category: "Residential Architecture",
    type: "Residential Exterior",
    slug: "/projects/sharma-residence",
    image: "/images/vara/projects/residential-exterior/sharma-residence/sharma-residence-portfolio-view-01.jpeg",
    description: "A multi-level family residence concept characterised by stacked balconies, integrated planting and a vertical timber-look screen.",
  },
  {
    id: "04",
    name: "Mohanraj Residence",
    category: "Residential Interiors",
    type: "Residential Interior",
    slug: "/projects/mohanraj-residence",
    image: "/images/vara/projects/residential-interior/mohanraj-residence/mohanraj-residence-portfolio-view-01.jpeg",
    description: "A welcoming living-room interior concept featuring neutral upholstery, warm wood finishes, illuminated display shelving and softly curved wall detailing.",
  },
  {
    id: "05",
    name: "Ramkumar Residence",
    category: "Residential Interiors",
    type: "Residential Interior",
    slug: "/projects/ramkumar-residence",
    image: "/images/vara/projects/residential-interior/ramkumar-residence/ramkumar-residence-portfolio-view-01.jpeg",
    description: "A refined interior concept centred on an onyx-look living-room feature wall, complementary timber slats and soft cream surfaces.",
  },
  {
    id: "06",
    name: "Sivachandran Residence",
    category: "Residential Interiors",
    type: "Residential Interior",
    slug: "/projects/sivachandran-residence",
    image: "/images/vara/projects/residential-interior/sivachandran-residence/sivachandran-residence-portfolio-view-01.jpeg",
    description: "A coordinated interior design concept connecting different areas of the home through harmonious materials and finishes.",
  },
  {
    id: "07",
    name: "Easwaran Kovil Bridge Food Court",
    category: "Commercial Architecture",
    type: "Commercial Exterior",
    slug: "/projects/easwaran-kovil-bridge-food-court",
    image: "/images/vara/projects/commercial-exterior/easwaran-food-court/easwaran-food-court-portfolio-view-01.jpeg",
    description: "A waterfront commercial design concept featuring two levels of dining, open-air circulation, terrace seating and landscaped public spaces.",
  },
];

const filters = [
  { label: "All Projects", value: "All" },
  { label: "Residential Architecture", value: "Residential Architecture" },
  { label: "Residential Interiors", value: "Residential Interiors" },
  { label: "Commercial Architecture", value: "Commercial Architecture" },
];

const ease = [0.22, 1, 0.36, 1];

const heroContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
  exit: {
    opacity: 0,
    y: 15,
    transition: { duration: 0.25 },
  },
};

const approachItems = [
  {
    number: "01",
    title: "Understand",
    description: "Understand the space and its purpose.",
    Icon: Layers3,
  },
  {
    number: "02",
    title: "Conceptualise",
    description: "Explore ideas and design possibilities.",
    Icon: House,
  },
  {
    number: "03",
    title: "Design",
    description: "Develop considered design solutions.",
    Icon: Building2,
  },
  {
    number: "04",
    title: "Present",
    description: "Present the design concept with care.",
    Icon: ArrowUpRight,
  },
];

function ProjectCard({ project, index, featured }) {
  return (
    <motion.article
      layout
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={`${styles.projectCard} ${
        featured ? styles.projectCardFeatured : ""
      }`}
    >
      <a
        href={project.slug}
        className={styles.projectCardLink}
        aria-label={`Explore ${project.name}`}
      >
        <div className={styles.projectCardImage}>
          <motion.img
            src={project.image}
            alt={`${project.name} ${project.type}`}
            loading={index < 2 ? "eager" : "lazy"}
            whileHover={{ scale: 1.065 }}
            transition={{ duration: 1.1, ease }}
          />

          <div className={styles.projectCardShade} />

          <span className={styles.projectNumber}>
            {project.id}
          </span>

          <div className={styles.projectCardInfo}>
            <div className={styles.projectCardTitle}>
              <span className={styles.projectCardAccent} />

              <div>
                <h2>{project.name}</h2>
                <span>{project.type}</span>
              </div>
            </div>

            <span className={styles.projectViewLink}>
              View Project
              <ArrowUpRight size={17} />
            </span>
          </div>
        </div>
      </a>
    </motion.article>
  );
}

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;

    return projects.filter(
      (project) => project.category === activeFilter
    );
  }, [activeFilter]);

  return (
    <main className={styles.projectsPage}>
      {/* HERO */}

      <section className={styles.hero}>
        <motion.div
          className={styles.heroImage}
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease }}
        />

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <motion.div
            className={styles.heroCopy}
            variants={heroContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              className={styles.eyebrow}
              variants={heroItem}
            >
              Our Portfolio
              <span />
            </motion.span>

            <motion.h1 variants={heroItem}>
              A Collection of
              <br />
              Spaces and <em>Ideas.</em>
            </motion.h1>

            <motion.p variants={heroItem}>
              Explore VARA's selected residential architecture,
              interior design and commercial spatial concepts.
              Every project represents an exploration of forms,
              materials, light and spatial experience.
            </motion.p>

            <motion.a
              href="#project-collection"
              className={styles.primaryButton}
              variants={heroItem}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Projects
              <ArrowUpRight size={18} />
            </motion.a>
          </motion.div>

          <motion.div
            className={styles.heroBottom}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, ease }}
          >
            <div className={styles.stat}>
              <Layers3 />
              <div>
                <strong>07</strong>
                <span>Projects</span>
              </div>
            </div>

            <div className={styles.stat}>
              <House />
              <div>
                <strong>06</strong>
                <span>Residential</span>
              </div>
            </div>

            <div className={styles.stat}>
              <Building2 />
              <div>
                <strong>01</strong>
                <span>Commercial</span>
              </div>
            </div>

            <div className={styles.heroSignature}>
              Architecture <i>/</i> Interiors <i>/</i> Spatial Design
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECT COLLECTION */}

      <section
        className={styles.collection}
        id="project-collection"
      >
        <motion.div
          className={styles.filterBar}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
        >
          <div className={styles.filterList}>
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={`${styles.filter} ${
                  activeFilter === filter.value ? styles.active : ""
                }`}
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={activeFilter === filter.value}
              >
                {filter.label}

                {activeFilter === filter.value && (
                  <motion.span
                    className={styles.filterIndicator}
                    layoutId="projects-filter-indicator"
                    transition={{ duration: 0.3, ease }}
                  />
                )}
              </button>
            ))}
          </div>

          <motion.span
            key={filteredProjects.length}
            className={styles.filterCount}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {String(filteredProjects.length).padStart(2, "0")} Projects
          </motion.span>
        </motion.div>

        <motion.div layout className={styles.projectsGrid}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                featured={
                  project.id === "07" && activeFilter === "All"
                }
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* DESIGN APPROACH */}

      <section className={styles.approach}>
        <motion.div
          className={styles.approachHeading}
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <span className={styles.eyebrow}>
            Our Approach
            <span />
          </span>

          <h2>
            From Vision
            <br />
            to <em>Reality.</em>
          </h2>
        </motion.div>

        <motion.div
          className={styles.approachSteps}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.16 },
            },
          }}
        >
          {approachItems.map(({ number, title, description, Icon }) => (
            <motion.div
              className={styles.approachStep}
              key={number}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease },
                },
              }}
            >
              <motion.span
                className={styles.approachIcon}
                whileHover={{ y: -5, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <Icon />
              </motion.span>

              <small>{number}</small>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FINAL CTA */}

      <section className={styles.finalCta}>
        <div className={styles.ctaImage}>
          <img
            src="/images/vara/projects/residential-interior/ramkumar-residence/ramkumar-residence-portfolio-view-02.jpeg"
            alt="VARA residential interior design visualisation"
            loading="lazy"
          />
        </div>

        <motion.div
          className={styles.ctaContent}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <span className={`${styles.eyebrow} ${styles.ctaEyebrow}`}>
            Let's Create Something Meaningful
            <span />
          </span>

          <h2>Your Project Could Be Our Next Design Story.</h2>

          <p>
            Have a project in mind? Let's explore the possibilities together.
          </p>

          <div className={styles.ctaActions}>
            <motion.a
              href="/contact"
              className={`${styles.primaryButton} ${styles.dark}`}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              Start a Conversation
              <ArrowUpRight size={18} />
            </motion.a>

            <a
              href="/services"
              className={styles.secondaryLink}
            >
              Explore Our Services
              <ArrowRight size={17} />
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default Projects;
