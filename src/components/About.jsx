import { BriefcaseBusiness, Code2, Lightbulb, Users } from "lucide-react";

const aboutItems = [
  { label: "Projects completed", number: 7 },
  { label: "Years of coding", number: 3 },
];

const About = () => (
  <section id="about" className="section-section" aria-labelledby="about-heading">
    <div className="container">
      <header className="section-heading">
        <p className="eyebrow"><span className="section-index">02</span> About me</p>
        <h2 id="about-heading" className="section-title">
          <span className="heading-line-mask"><span className="heading-line">Thoughtful by design.</span></span>
          <span className="heading-line-mask"><span className="heading-line">Reliable by default.</span></span>
        </h2>
        <p className="section-introduction">A practical approach to software, shaped by real-world problems, collaborative work, and continuous learning.</p>
      </header>

      <div className="about-bento">
        <article className="about-tile about-biography reveal-up">
          <div className="tile-topline"><span className="tile-code-mark">01 / PROFILE</span><Code2 size={18} aria-hidden="true" /></div>
          <h3>Building practical software solutions for real-world problems</h3>
          <div className="about-prose">
            <p>
              I am a final-year undergraduate pursuing a B.Sc. (Hons) in
              Information Technology at the Sri Lanka Institute of Information
              Technology, with hands-on industry experience as a{" "}
              <strong>Software Engineering Intern</strong> at Sri Lanka
              Insurance Corporation.
            </p>
            <p>
              During my internship, I contributed to enterprise applications
              such as the Life Net Dashboard Revamp and the Loss Incident
              Reporting System. My responsibilities included developing
              responsive user interfaces, integrating REST APIs, implementing
              backend functionality, and working with enterprise databases.
            </p>
            <p>
              I have practical experience with React.js, ASP.NET Core, .NET Web
              API, Oracle Database, and modern software development practices. I
              enjoy creating reliable, maintainable, and user-friendly
              applications while continuously improving my technical and
              problem-solving skills.
            </p>
            <p>
              I am currently seeking Software Engineering opportunities where I
              can contribute to meaningful projects, collaborate with
              experienced development teams, and continue growing as a
              professional software engineer.
            </p>
          </div>
          <div className="about-signoff"><span>IMAL UDAYANGA</span><span>SOFTWARE ENGINEER / SLIIT</span></div>
        </article>

        <article className="about-tile about-focus-tile reveal-up">
          <div className="tile-topline"><span className="tile-code-mark">02 / FOCUS</span><Code2 size={18} aria-hidden="true" /></div>
          <h3>Full-Stack Development</h3>
          <p>Building frontend, backend, API, and database-driven applications.</p>
          <div className="about-flow" aria-hidden="true">
            <span>UI</span><i /><span>API</span><i /><span>DB</span>
          </div>
        </article>

        <article className="about-tile about-experience-tile reveal-up">
          <div className="tile-topline"><span className="tile-code-mark">03 / PRACTICE</span><BriefcaseBusiness size={18} aria-hidden="true" /></div>
          <h3>Industry Experience</h3>
          <p>Contributed to enterprise software projects during my internship.</p>
          <span className="about-tile-foot">SLIC <i>·</i> ENTERPRISE SOFTWARE</span>
        </article>

        <article className="about-tile about-collaboration-tile reveal-up">
          <div className="tile-topline"><span className="tile-code-mark">04 / PEOPLE</span><Users size={18} aria-hidden="true" /></div>
          <h3>Team Collaboration</h3>
          <p>Experienced in teamwork, debugging, version control, and iterative development.</p>
        </article>

        <article className="about-tile about-interest-tile reveal-up">
          <div className="tile-topline"><span className="tile-code-mark">05 / INTERESTS</span><Lightbulb size={18} aria-hidden="true" /></div>
          <h3>What drives my work</h3>
          <p>Problem solving, reliable applications, user-friendly interfaces, and learning through building.</p>
        </article>

        <article className="about-tile about-stat-tile reveal-up" aria-label="Portfolio statistics">
          <div className="tile-topline"><span className="tile-code-mark">06 / IN NUMBERS</span><span>↗</span></div>
          <div className="about-stats">
            {aboutItems.map(({ label, number }) => (
              <div className="about-stat" key={label}>
                <strong><span className="stat-count" data-count={number}>{number}</span><span>+</span></strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default About;
