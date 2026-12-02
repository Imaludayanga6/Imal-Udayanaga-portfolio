
import SkillCard from "./SkillCard";
import {
  Code2,
  Server,
  Smartphone,
  Database,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: Code2,
    description: "Building responsive and user-friendly web interfaces.",
    code: "const view = <Portfolio />;",
    skills: [
      {
        imgSrc: "/images/html.svg",
        label: "HTML",
        desc: "Semantic Markup",
      },
      {
        imgSrc: "/images/css3.svg",
        label: "CSS",
        desc: "Responsive Styling",
      },
      {
        imgSrc: "/images/javascript.svg",
        label: "JavaScript",
        desc: "Web Development",
      },
      {
        imgSrc: "/images/react.svg",
        label: "React.js",
        desc: "Frontend Library",
      },
      {
        imgSrc: "/images/tailwindcss.svg",
        label: "Tailwind CSS",
        desc: "Utility-First CSS",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: Server,
    description:
      "Developing APIs, business logic, and server-side applications.",
    code: 'app.MapGet("/api/status", handler);',
    skills: [
      {
        imgSrc: "/images/.net.svg",
        label: "ASP.NET Core",
        desc: "Backend Framework",
      },
      {
        imgSrc: "/images/c-sharp.svg",
        label: "C#",
        desc: "Backend Development",
      },
      {
        imgSrc: "/images/nodejs.svg",
        label: "Node.js",
        desc: "JavaScript Runtime",
      },
      {
        imgSrc: "/images/python.svg",
        label: "Python",
        desc: "Application Development",
      },
      {
        imgSrc: "/images/java.svg",
        label: "Java",
        desc: "Object-Oriented Programming",
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile and Programming",
    icon: Smartphone,
    description:
      "Programming experience across mobile and system development.",
    code: "class MainActivity : Activity()",
    skills: [
      {
        imgSrc: "/images/kotlin.svg",
        label: "Kotlin",
        desc: "Android Development",
      },
      {
        imgSrc: "/images/c++.svg",
        label: "C++",
        desc: "Programming Language",
      },
      {
        imgSrc: "/images/c.svg",
        label: "C",
        desc: "Programming Language",
      },
    ],
  },
  {
    id: "database",
    title: "Databases",
    icon: Database,
    description:
      "Designing, querying, and integrating relational and NoSQL databases.",
    code: "SELECT * FROM applications;",
    skills: [
      {
        imgSrc: "/images/oracle.svg",
        label: "Oracle Database",
        desc: "Enterprise Database",
      },
      {
        imgSrc: "/images/mysql.svg",
        label: "MySQL",
        desc: "Relational Database",
      },
      {
        imgSrc: "/images/mongodb.svg",
        label: "MongoDB",
        desc: "NoSQL Database",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools and Platforms",
    icon: Wrench,
    description:
      "Tools used for development, collaboration, and deployment.",
    code: "git status --short",
    skills: [
      {
        imgSrc: "/images/git.svg",
        label: "Git",
        desc: "Version Control",
      },
      {
        imgSrc: "/images/linux.svg",
        label: "Linux",
        desc: "Development Environment",
      },
    ],
  },
];

const Skill = () => {
  return (
    <section id="skills" className="section-section section-skills" aria-labelledby="skills-heading">
      <div className="container">
        <header className="section-heading section-heading-split">
          <div>
            <p className="eyebrow"><span className="section-index">05</span> Technical skills</p>
            <h2 id="skills-heading" className="section-title">
              <span className="heading-line-mask"><span className="heading-line">Tools for making</span></span>
              <span className="heading-line-mask"><span className="heading-line">things work.</span></span>
            </h2>
            <p className="section-introduction">Programming languages, frameworks, databases, and tools I use across web, mobile, and enterprise application development.</p>
          </div>
          <div className="skills-overview" aria-label="18 technologies across five categories">
            <strong>18 <span>technologies</span></strong>
            <i aria-hidden="true" />
            <strong>05 <span>categories</span></strong>
          </div>
        </header>

        <div className="skills-bento-grid">
          {skillGroups.map(
            ({
              id,
              title,
              description,
              code,
              skills,
              icon: CategoryIcon,
            }) => (
              <section
                key={id}
                className={`skill-category skill-category-${id}`}
                aria-labelledby={`skill-category-${id}-heading`}
              >
                <div className="skill-category-heading">
                  <span className="skill-category-icon" aria-hidden="true"><CategoryIcon size={20} strokeWidth={1.8} /></span>
                  <div className="skill-category-copy">
                    <p className="skill-category-number">/{String(skillGroups.findIndex((group) => group.id === id) + 1).padStart(2, "0")}</p>
                    <h3 id={`skill-category-${id}-heading`}>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>

                <div className={`skill-grid skill-grid-${id}`}>
                  {skills.map(({ imgSrc, label, desc }) => (
                    <SkillCard
                      key={label}
                      imgSrc={imgSrc}
                      label={label}
                      desc={desc}
                    />
                  ))}
                </div>

                <div className="skill-code-preview">
                  <span aria-hidden="true">$</span>
                  <code>{code}</code>
                  <span className="skill-code-cursor" aria-hidden="true" />
                </div>
              </section>
            )
          )}
        </div>

      </div>
    </section>
  );
};

export default Skill;
