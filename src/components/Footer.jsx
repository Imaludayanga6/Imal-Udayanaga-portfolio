import { ArrowUpRight, MoveUpRight, RotateCcw } from "lucide-react";
import PropTypes from "prop-types";
import { ButtonPrimary } from "./Button";

const sitemap = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#journey" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/Imaludayanga6" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/imal-udayanga-b13631269" },
];

const Footer = ({ onReplayIntro }) => (
  <footer className="portfolio-footer">
    <div className="container">
      <div className="footer-cta">
        <div className="footer-cta-copy">
          <p className="eyebrow"><span className="section-index">09</span> Available for opportunities</p>
          <h2 className="footer-headline">
            <span className="heading-line-mask"><span className="heading-line">Let&apos;s make</span></span>
            <span className="heading-line-mask"><span className="heading-line">something useful.</span></span>
          </h2>
          <p>I am open to Software Engineering internships, graduate roles, and collaborative development opportunities.</p>
          <ButtonPrimary href="#contact" label="Start a conversation" icon="arrow_outward" />
        </div>
        <div className="footer-terminal" aria-label="Decorative terminal window">
          <div className="footer-terminal-bar"><span><i /><i /><i /></span><small>build.log</small><span>●</span></div>
          <p><i>01</i><b>$</b> echo &quot;good work starts with a conversation&quot;</p>
          <p><i>02</i><span className="footer-terminal-output">Good work starts with a conversation.</span></p>
          <p><i>03</i><b>$</b> <span className="footer-terminal-cursor" aria-hidden="true" /></p>
        </div>
      </div>

      <div className="footer-directory">
        <a href="#home" className="footer-signature">
          <img src="/images/imal1.jpeg" width={42} height={42} alt="" />
          <span><strong>Imal Udayanga</strong><small>Software Engineer</small></span>
        </a>
        <div className="footer-link-group">
          <p className="micro-label">Explore</p>
          <nav aria-label="Footer navigation">
            {sitemap.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
        <div className="footer-link-group">
          <p className="micro-label">Elsewhere</p>
          <nav aria-label="Professional profiles">
            {socials.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={13} aria-hidden="true" /></a>
            ))}
          </nav>
        </div>
        <a className="footer-back-top" href="#home">Back to top <MoveUpRight size={15} aria-hidden="true" /></a>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Imal Udayanga. All rights reserved.</p>
        <button
          type="button"
          className="footer-replay-intro"
          onClick={onReplayIntro}
          aria-label="Replay the portfolio introduction"
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>Replay Intro</span>
        </button>
        <p>Designed with intent <span aria-hidden="true">·</span> Built with React</p>
      </div>
    </div>
  </footer>
);

Footer.propTypes = {
  onReplayIntro: PropTypes.func.isRequired,
};

export default Footer;
