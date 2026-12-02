import { ArrowUpRight, GraduationCap } from "lucide-react";

const focusAreas = [
  "Full-stack web application development",
  "Object-oriented programming",
  "Database design and management",
  "Mobile application development",
];

const Education = () => (
  <section id="education" className="section-section section-education" aria-labelledby="education-heading">
    <div className="container">
      <header className="section-heading">
        <p className="eyebrow"><span className="section-index">06</span> Education</p>
        <h2 id="education-heading" className="section-title">
          <span className="heading-line-mask"><span className="heading-line">A strong technical</span></span>
          <span className="heading-line-mask"><span className="heading-line">foundation.</span></span>
        </h2>
      </header>

      <article className="education-record reveal-up">
        <span className="education-timeline-draw" aria-hidden="true" />
        <div className="education-side">
          <span className="education-mark"><GraduationCap size={27} aria-hidden="true" /></span>
          <span className="education-period">2022 <i>—</i> Present</span>
        </div>
        <div className="education-main">
          <p className="education-kicker">Undergraduate degree</p>
          <h3>B.Sc. (Hons) in Information Technology</h3>
          <p className="education-institution">Sri Lanka Institute of Information Technology (SLIIT)</p>
          <p className="education-description">Final-year undergraduate developing knowledge and practical experience in software engineering, full-stack development, databases, and mobile application development.</p>
          <div className="education-focus">
            <p className="micro-label">Areas of focus</p>
            <ul>{focusAreas.map((area) => <li key={area}>{area}</li>)}</ul>
          </div>
        </div>
        <ArrowUpRight className="education-arrow" size={22} aria-hidden="true" />
      </article>
    </div>
  </section>
);

export default Education;
