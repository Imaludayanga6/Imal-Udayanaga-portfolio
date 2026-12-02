import { ArrowUpRight, BriefcaseBusiness, Check } from "lucide-react";

const Journey = () => (
  <section id="journey" className="section-section section-experience" aria-labelledby="journey-heading">
    <div className="container">
      <header className="section-heading section-heading-split">
        <div>
          <p className="eyebrow"><span className="section-index">03</span> Professional experience</p>
          <h2 id="journey-heading" className="section-title">
            <span className="heading-line-mask"><span className="heading-line">Work that moves</span></span>
            <span className="heading-line-mask"><span className="heading-line">ideas forward.</span></span>
          </h2>
        </div>
        <p className="section-introduction">Industry experience contributing to enterprise software, responsive interfaces, APIs, and database-backed systems.</p>
      </header>

      <div className="experience-timeline">
        <span className="experience-timeline-draw" aria-hidden="true" />
        <article className="experience-entry reveal-up">
          <div className="experience-marker" aria-hidden="true"><span>01</span><i /></div>
          <div className="experience-card">
            <div className="experience-meta">
              <span className="experience-type"><BriefcaseBusiness size={15} aria-hidden="true" /> Internship</span>
              <span className="experience-date">March 2025 <i>—</i> June 2026</span>
            </div>
            <div className="experience-main">
              <div className="experience-title-block">
                <p className="experience-company">Sri Lanka Insurance Corporation (SLIC)</p>
                <h3>Software Engineering Intern</h3>
                <p className="experience-summary">Contributed to enterprise software development using React.js, ASP.NET Core Web API, and Oracle Database.</p>
              </div>
              <div className="experience-projects">
                <p className="micro-label">Selected contributions</p>
                <ul>
                  <li><Check size={15} aria-hidden="true" /><span>Contributed to the Life Net Dashboard Revamp</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>Developed features for the Loss Incident Reporting System</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>Integrated frontend interfaces with REST APIs</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>Worked with Oracle Database and role-based access control</span></li>
                </ul>
              </div>
            </div>
            <div className="experience-footer">
              <div className="experience-tech" aria-label="Technologies and methods">
                {["React.js", "ASP.NET Core Web API", "Oracle Database", "REST APIs", "Role-based access control"].map((item) => <span key={item}>{item}</span>)}
              </div>
              <span className="experience-endmark" aria-hidden="true"><ArrowUpRight size={17} /></span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default Journey;
