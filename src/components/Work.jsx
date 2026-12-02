import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { ArrowDownRight, ArrowUpRight, Check, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const works = [
  {
    number: "01",
    imgSrc: "/images/Lifenet.png",
    title: "Life Net Dashboard Revamp",
    organization: "Sri Lanka Insurance Corporation",
    category: "Enterprise Application",
    tags: ["React.js", ".NET Web API", "Oracle"],
    description:
      "Revamped an enterprise insurance dashboard with dynamic user interfaces, interactive GWP charts, Active Directory integration, and Oracle database connectivity.",
    highlights: [
      "Developed a dynamic enterprise dashboard interface",
      "Implemented interactive GWP data visualizations",
      "Integrated Active Directory authentication",
      "Connected frontend components with Oracle-backed APIs",
    ],
  },
  {
    number: "02",
    imgSrc: "/images/LossIncident.png",
    title: "Loss Incident Reporting System",
    organization: "Sri Lanka Insurance Corporation",
    category: "Enterprise Application",
    tags: ["ASP.NET Core", "Oracle", "RBAC"],
    description:
      "Developed an enterprise incident management system with role-based access control, structured reporting workflows, and strict user permission handling.",
    highlights: [
      "Implemented role-based access control",
      "Developed incident reporting and management workflows",
      "Configured user permission handling",
      "Integrated the application with Oracle Database",
    ],
  },
  {
    number: "03",
    imgSrc: "/images/gim-management.png",
    title: "Gym Microservices System",
    organization: "Academic Group Project",
    category: "Distributed Web Application",
    tags: ["Microservices", "React.js", "Node.js"],
    description:
      "A distributed gym management application developed using a microservices architecture to support modularity, maintainability, and scalability.",
    highlights: [
      "Designed a microservices-based architecture",
      "Separated application features into modular services",
      "Developed a scalable distributed system",
      "Created a responsive React.js interface",
    ],
    projectLink: "https://github.com/denuwan-umayanga/IT4020-gym-microservices",
  },
  {
    number: "04",
    imgSrc: "/images/Skill-Share.png",
    title: "Skill-Share Learning Platform",
    organization: "Academic Project",
    category: "Full-Stack Web Application",
    tags: ["React.js", "Spring Boot", "MongoDB"],
    description:
      "A full-stack learning platform where users can create step-by-step guides, upload media, share knowledge, and engage with a learning community.",
    highlights: [
      "Created step-by-step learning guide functionality",
      "Implemented image and media uploading",
      "Added community engagement features",
      "Developed a complete full-stack user experience",
    ],
    projectLink: "https://github.com/Imaludayanga6/Skill-Share",
  },
  {
    number: "05",
    imgSrc: "/images/vehicle-service.png",
    title: "Vehicle Service Management System",
    organization: "Academic Group Project",
    category: "Full-Stack Web Application",
    tags: ["MERN Stack", "Express.js", "MongoDB"],
    description:
      "A vehicle service management platform with appointment scheduling, mechanic assignment workflows, customer management, and service history tracking.",
    highlights: [
      "Implemented online appointment scheduling",
      "Developed mechanic assignment workflows",
      "Added vehicle service history tracking",
      "Created customer and service management features",
    ],
    projectLink: "https://github.com/senurasanketh/Online_Vehicle_Service",
  },
  {
    number: "06",
    imgSrc: "/images/MultitaskMobileApp.png",
    title: "Multitask Mobile Application",
    organization: "Personal Project",
    category: "Android Application",
    tags: ["Android Studio", "Kotlin", "Mobile"],
    description:
      "A native Android application designed to help users organize daily tasks, manage schedules, and improve personal time management.",
    highlights: [
      "Developed daily task management features",
      "Implemented schedule organization",
      "Added time-management functionality",
      "Created a native Android user experience",
    ],
    projectLink: "https://github.com/Imaludayanga6/Multi-Task-App",
  },
  {
    number: "07",
    imgSrc: "/images/OnlineProperty.png",
    title: "Online Property Management System",
    organization: "Academic Project",
    category: "Web Application",
    tags: ["PHP", "JavaScript", "MySQL"],
    description:
      "A web-based platform enabling landlords and tenants to manage property listings, rental information, payments, and maintenance requests.",
    highlights: [
      "Developed property listing management",
      "Implemented rental information tracking",
      "Added maintenance request handling",
      "Created landlord and tenant workflows",
    ],
    projectLink: "https://github.com/Imaludayanga6/online-property-management-system-",
  },
];

const categories = ["All", "Enterprise", "Web", "Mobile"];

const Work = ({ theme }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const modalRef = useRef(null);
  const projectGridRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const closeTimerRef = useRef(null);
  const closingRef = useRef(false);
  const [isClosing, setIsClosing] = useState(false);
  const filteredWorks = works.filter((project) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Enterprise") return project.category === "Enterprise Application";
    if (activeCategory === "Mobile") return project.category === "Android Application";
    return project.category !== "Enterprise Application" && project.category !== "Android Application";
  });

  const openModal = (project) => {
    closingRef.current = false;
    setIsClosing(false);
    previousFocusRef.current = document.activeElement;
    setSelectedProject(project);
  };

  const closeModal = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setSelectedProject(null);
      setIsClosing(false);
      closingRef.current = false;
      closeTimerRef.current = null;
      previousFocusRef.current?.focus();
    }, 240);
  };

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const grid = projectGridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll(".project-item");
    const images = grid.querySelectorAll(".project-visual img");
    const tags = grid.querySelectorAll(".project-tags span");
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: grid,
        start: "top 88%",
        toggleActions: "play none none none",
        once: true,
      },
    });

    timeline
      .fromTo(cards, { y: 30, scale: 0.985 }, {
        y: 0,
        scale: 1,
        duration: 0.62,
        stagger: 0.085,
        ease: "power3.out",
      })
      .fromTo(images, { clipPath: "inset(0 0 12% 0)", scale: 1.045 }, {
        clipPath: "inset(0 0 0% 0)",
        scale: 1,
        duration: 0.58,
        stagger: 0.06,
        ease: "power2.out",
      }, 0)
      .fromTo(tags, { y: 5 }, {
        y: 0,
        duration: 0.28,
        stagger: 0.025,
        ease: "power2.out",
      }, 0.22)
      .set([...cards, ...images, ...tags], {
        clearProps: "transform,opacity,visibility,clipPath",
      }, ">");

    ScrollTrigger.refresh();
    return () => timeline.kill();
  }, { scope: projectGridRef, dependencies: [activeCategory], revertOnUpdate: true });

  useEffect(() => () => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    const closeForIntroReplay = () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
      closingRef.current = false;
      setIsClosing(false);
      setSelectedProject(null);
    };
    window.addEventListener("portfolio:replay-intro", closeForIntroReplay);
    return () => window.removeEventListener("portfolio:replay-intro", closeForIntroReplay);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = modalRef.current?.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="work" className="section-section section-work" aria-labelledby="work-heading" data-theme={theme}>
      <div className="container">
        <header className="section-heading section-heading-split">
          <div>
            <p className="eyebrow"><span className="section-index">04</span> Selected work</p>
            <h2 id="work-heading" className="section-title">
              <span className="heading-line-mask"><span className="heading-line">Built for people.</span></span>
              <span className="heading-line-mask"><span className="heading-line">Made to work.</span></span>
            </h2>
          </div>
          <p className="section-introduction">Enterprise, web, mobile, and full-stack applications from industry experience, academic work, and personal development.</p>
        </header>

        <div className="project-toolbar">
          <div className="work-filter-list" role="group" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`work-filter${activeCategory === category ? " active" : ""}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="project-count"><i>{String(filteredWorks.length).padStart(2, "0")}</i> projects</span>
        </div>

        <div ref={projectGridRef} className="work-project-grid" aria-live="polite">
          {filteredWorks.map((project) => (
            <article
              key={project.number}
              className={`project-item project-item-${project.number}${project.number === "01" ? " project-item-featured" : ""}`}
            >
              <button
                type="button"
                className="project-card"
                onClick={() => openModal(project)}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse" ||
                      !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
                  const bounds = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
                  event.currentTarget.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
                }}
                aria-label={`View details about ${project.title}`}
              >
                <figure className="project-visual">
                  <img src={project.imgSrc} alt={`${project.title} project preview`} loading="lazy" decoding="async" />
                  <span className="project-visual-index">{project.number} <i>/ 07</i></span>
                  <span className="project-open-cue" aria-hidden="true"><ArrowUpRight size={19} /></span>
                </figure>
                <div className="project-copy">
                  <div className="project-card-meta">
                    <span>{project.category}</span>
                    <span>{project.organization}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags" aria-label="Technologies used">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <span className="project-read-more">Open case study <ArrowUpRight size={15} aria-hidden="true" /></span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className={`project-modal-backdrop${isClosing ? " is-closing" : ""}`}
          onMouseDown={(event) => {
            if (!isClosing && event.target === event.currentTarget) closeModal();
          }}
          role="presentation"
        >
          <section
            ref={modalRef}
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-description"
          >
            <button ref={closeButtonRef} type="button" className="project-modal-close" onClick={closeModal} aria-label="Close project details">
              <X size={20} aria-hidden="true" />
            </button>
            <figure className="project-modal-visual">
              <img src={selectedProject.imgSrc} alt={`${selectedProject.title} preview`} />
              <figcaption><span>{selectedProject.number} / 07</span><span>{selectedProject.category}</span></figcaption>
            </figure>
            <div className="project-modal-copy">
              <p className="eyebrow project-modal-org">{selectedProject.organization}</p>
              <h2 id="project-modal-title">{selectedProject.title}</h2>
              <div className="project-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <p id="project-modal-description" className="project-modal-description">{selectedProject.description}</p>
              <h3>Project highlights</h3>
              <ul className="project-highlight-list">
                {selectedProject.highlights.map((highlight) => <li key={highlight}><Check size={16} aria-hidden="true" /><span>{highlight}</span></li>)}
              </ul>
              <div className="project-modal-actions">
                {selectedProject.projectLink && (
                  <a className="button button-primary" href={selectedProject.projectLink} target="_blank" rel="noopener noreferrer">
                    View on GitHub <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                <button className="button button-quiet" type="button" onClick={closeModal}><ArrowDownRight size={16} aria-hidden="true" /> Back to projects</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
};

Work.propTypes = {
  theme: PropTypes.oneOf(["dark", "light"]).isRequired,
};

export default Work;
