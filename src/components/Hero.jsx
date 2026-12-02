import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const coreTechnologies = ["React.js", ".NET Core", "Oracle Database", "REST APIs"];

const Hero = () => (
  <section id="home" className="hero-section" aria-labelledby="hero-title">
    <div className="hero-grid-pattern" aria-hidden="true" />
    <div className="container hero-layout">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="section-index">01</span>
          <span>Developer portfolio <i>/</i> Sri Lanka</span>
        </p>

        <p className="availability">
          <span className="availability-dot" aria-hidden="true" />
          Open to Software Engineering Opportunities
        </p>

        <h1 id="hero-title" className="hero-title">
          <span className="hero-name">
            <span className="hero-line-mask"><span className="hero-name-line">Imal</span></span>
            <span className="hero-line-mask"><span className="hero-name-line">Udayanga<span className="hero-period">.</span></span></span>
          </span>
          <span className="hero-role">
            <span className="hero-line-mask"><span className="hero-role-line">Software engineer</span></span>
            <span className="hero-line-mask"><span className="hero-role-line">building <em>reliable systems.</em></span></span>
          </span>
        </h1>

        <p className="hero-description">
          I&apos;m a final-year IT undergraduate at SLIIT with hands-on experience
          developing full-stack web and enterprise applications using React.js,
          .NET Core, Oracle Database, and modern software engineering practices.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore projects <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a className="button button-quiet" href="/Imal_Udayanga_CV.pdf" download>
            Download CV <Download size={15} aria-hidden="true" />
          </a>
          <a className="button button-quiet" href="#contact">
            Contact <Mail size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-socials" aria-label="Professional profiles">
          <a href="https://github.com/Imaludayanga6" target="_blank" rel="noopener noreferrer">
            <FaGithub aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a href="https://www.linkedin.com/in/imal-udayanga-b13631269" target="_blank" rel="noopener noreferrer">
            <FaLinkedin aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-stack">
          <span className="micro-label">Currently working with</span>
          <div className="hero-stack-list">
            {coreTechnologies.map((technology, index) => (
              <span key={technology}>
                <i aria-hidden="true">{String(index + 1).padStart(2, "0")}</i>
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className="hero-art"
        role="group"
        aria-label="Profile and technology overview"
        onPointerMove={(event) => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
              !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const image = event.currentTarget.querySelector(".hero-portrait img");
          image?.style.setProperty("--portrait-x", `${(event.clientX - bounds.left - bounds.width / 2) * 0.018}px`);
          image?.style.setProperty("--portrait-y", `${(event.clientY - bounds.top - bounds.height / 2) * 0.018}px`);
        }}
        onPointerLeave={(event) => {
          const image = event.currentTarget.querySelector(".hero-portrait img");
          image?.style.setProperty("--portrait-x", "0px");
          image?.style.setProperty("--portrait-y", "0px");
        }}
      >
        <div className="hero-art-orbit hero-art-orbit-one" aria-hidden="true" />
        <div className="hero-art-orbit hero-art-orbit-two" aria-hidden="true" />
        <div className="hero-art-label hero-art-label-top"><span>IM / 01</span><span>SOFTWARE ENGINEER</span></div>
        <figure className="hero-portrait">
          <img
            src="/images/Imal2.png"
            width={656}
            height={656}
            alt="Portrait of Imal Udayanga, Software Engineer"
          />
          <figcaption>
            <span>IMAL UDAYANGA</span>
            <span>Information Technology · SLIIT</span>
          </figcaption>
        </figure>

        <div className="hero-code-card" role="group" aria-label="Developer technology profile">
          <div className="editor-topbar">
            <span className="editor-window-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="editor-file">engineer.ts</span>
            <span className="editor-status">● active</span>
          </div>
          <pre aria-label="Code example showing my actual technologies"><code>
            <span className="code-line"><i>01</i><b>const</b> engineer = {"{"}</span>
            <span className="code-line"><i>02</i>  name: <strong>&quot;Imal Udayanga&quot;</strong>,</span>
            <span className="code-line"><i>03</i>  stack: [</span>
            <span className="code-line"><i>04</i>    <strong>&quot;React.js&quot;</strong>, <strong>&quot;.NET Core&quot;</strong>,</span>
            <span className="code-line"><i>05</i>    <strong>&quot;Oracle Database&quot;</strong></span>
            <span className="code-line"><i>06</i>  ]</span>
            <span className="code-line"><i>07</i>{"}"}<span className="code-typing-cursor" aria-hidden="true" /></span>
          </code></pre>
        </div>

        <span className="hero-art-index" aria-hidden="true">01 <i>—</i> 08</span>
      </div>
    </div>
    <div className="hero-bottomline" aria-hidden="true">
      <span>RELIABLE SOFTWARE · THOUGHTFUL ENGINEERING · CONTINUOUS LEARNING</span>
      <span>SCROLL TO EXPLORE ↓</span>
    </div>
  </section>
);

export default Hero;
