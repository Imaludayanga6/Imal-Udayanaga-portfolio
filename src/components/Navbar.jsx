import { useEffect, useRef } from "react";
import PropTypes from "prop-types";

const navItems = [
  { label: "Home", link: "#home" },
  { label: "About", link: "#about" },
  { label: "Journey", link: "#journey" },
  { label: "Education", link: "#education" },
  { label: "Skills", link: "#skills" },
  { label: "Work", link: "#work" },
  { label: "Certificates", link: "#certificates" },
  { label: "Contact", link: "#contact" },
];

const Navbar = ({ navOpen, onNavigate }) => {
  const navRef = useRef(null);

  useEffect(() => {
    const sections = navItems.map(({ link }) => document.querySelector(link)).filter(Boolean);
    const updateActiveLink = () => {
      const marker = window.scrollY + window.innerHeight * 0.42;
      const activeSection = sections.reduce((current, section) => section.offsetTop <= marker ? section : current, sections[0]);
      if (!activeSection) return;
      navRef.current?.querySelectorAll("a").forEach((link) => {
        const active = link.hash === `#${activeSection.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);
    return () => {
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("resize", updateActiveLink);
    };
  }, []);

  return (
    <nav id="primary-navigation" ref={navRef} className={`navbar${navOpen ? " active" : ""}`} aria-label="Main navigation">
      {navItems.map(({ label, link }, index) => (
        <a
          href={link}
          key={link}
          className={`nav-link${index === 0 ? " active" : ""}`}
          onClick={onNavigate}
        >
          {label}
        </a>
      ))}
    </nav>
  );
};

Navbar.propTypes = {
  navOpen: PropTypes.bool.isRequired,
  onNavigate: PropTypes.func.isRequired,
};

export default Navbar;
