import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import PropTypes from "prop-types";
import Navbar from "./Navbar";
import DeveloperTerminal from "./DeveloperTerminal";

const Header = ({ theme, onToggleTheme }) => {
  const [navOpen, setNavOpen] = useState(false);
  const nextTheme = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setNavOpen(false);
    };
    const closeForIntroReplay = () => setNavOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("portfolio:replay-intro", closeForIntroReplay);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("portfolio:replay-intro", closeForIntroReplay);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="logo" aria-label="Imal Udayanga, home">
          <img src="/images/imal1.jpeg" width={42} height={42} alt="" />
          <span className="logo-copy">
            <strong>Imal Udayanga</strong>
            <small>Software Engineer</small>
          </span>
        </a>
        <div className="header-navigation">
          <button
            type="button"
            className="menu-btn"
            onClick={() => setNavOpen((previous) => !previous)}
            aria-expanded={navOpen}
            aria-controls="primary-navigation"
            aria-label={navOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className="material-symbols-rounded" aria-hidden="true">{navOpen ? "close" : "menu"}</span>
          </button>
          <Navbar navOpen={navOpen} onNavigate={() => setNavOpen(false)} />
        </div>
        <div className="header-actions">
          <DeveloperTerminal />
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
          </button>
          <a href="#contact" className="header-contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </header>
  );
};

Header.propTypes = {
  theme: PropTypes.oneOf(["light", "dark"]).isRequired,
  onToggleTheme: PropTypes.func.isRequired,
};

export default Header;
