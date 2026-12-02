import { useState } from "react";
import { ArrowUpRight, BadgeCheck, ChevronDown, GraduationCap } from "lucide-react";

const certificates = [
  {
    title: "Introduction to MEAN Stack",
    platform: "Simplilearn",
    category: "Full-Stack Development",
    link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzMzM1IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvdGh1bWJfNjg3OTAzNV8xNzIwMzc1MDc0LnBuZyIsInVzZXJuYW1lIjoiSy5BLkEuSW1hbCBVZGF5YW5nYSJ9&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion",
  },
  {
    title: ".NET Fundamentals",
    platform: "Great Learning",
    category: "Backend Development",
    link: "https://www.mygreatlearning.com/certificate/TIMSQGTC",
  },
  {
    title: "Foundational C# with Microsoft",
    platform: "Microsoft",
    category: "Programming",
    link: "https://www.freecodecamp.org/certification/fcc4ab8db6f-7ea4-4f49-8284-622dfef35eec/foundational-c-sharp-with-microsoft",
  },
  {
    title: "MongoDB Node.js Developer Path",
    platform: "MongoDB",
    category: "Database Development",
    subCertificates: [
      { title: "MongoDB CRUD Operations: Insert and Find Documents", link: "https://learn.mongodb.com/c/3tskhC4cTDOfavAcRjFnSg" },
      { title: "MongoDB CRUD Operations: Modifying Query Results", link: "https://learn.mongodb.com/c/8qOa8REfT0G7n0dUYhHUTg" },
      { title: "MongoDB CRUD Operations: Replace and Delete Documents", link: "https://learn.mongodb.com/c/d4wqJmdSSUO2pB7C_8uwBw" },
      { title: "MongoDB Data Modeling Intro", link: "https://learn.mongodb.com/c/OtTLYOO0R5SqVYwGHuNG_Q" },
    ],
  },
];

const Certificates = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleCertificateGroup = (index) => {
    setOpenIndex((currentIndex) => currentIndex === index ? null : index);
  };

  return (
    <section id="certificates" className="section-section section-certificates" aria-labelledby="certificates-heading">
      <div className="container">
        <header className="section-heading section-heading-split">
          <div>
            <p className="eyebrow"><span className="section-index">07</span> Learning & credentials</p>
            <h2 id="certificates-heading" className="section-title">
              <span className="heading-line-mask"><span className="heading-line">Knowledge in</span></span>
              <span className="heading-line-mask"><span className="heading-line">practice.</span></span>
            </h2>
          </div>
          <p className="section-introduction">Professional courses and certifications completed to strengthen my knowledge in software development, programming, backend technologies, and databases.</p>
        </header>

        <div className="credential-list">
          {certificates.map((certificate, index) => {
            const isOpen = openIndex === index;
            const listId = `certificate-list-${index}`;
            return (
              <article className={`credential-row${certificate.subCertificates ? " credential-row-group" : ""}`} key={`${certificate.platform}-${certificate.title}`}>
                <span className="credential-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="credential-icon" aria-hidden="true"><GraduationCap size={19} /></span>
                <div className="credential-copy">
                  <p>{certificate.platform}<span> / </span>{certificate.category}</p>
                  <h3>{certificate.title}</h3>
                  {certificate.subCertificates && (
                    <ul
                      id={listId}
                      className={`credential-sublist${isOpen ? " is-open" : ""}`}
                      aria-hidden={!isOpen}
                    >
                      {certificate.subCertificates.map((item) => (
                        <li key={item.title}>
                          <BadgeCheck size={15} aria-hidden="true" />
                          <a href={item.link} tabIndex={isOpen ? 0 : -1} target="_blank" rel="noopener noreferrer">{item.title}<ArrowUpRight size={13} aria-hidden="true" /></a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {certificate.link ? (
                  <a className="credential-link" href={certificate.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${certificate.title} certificate`}>
                    View credential <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    className="credential-link credential-toggle"
                    type="button"
                    onClick={() => toggleCertificateGroup(index)}
                    aria-expanded={isOpen}
                    aria-controls={listId}
                  >
                    {isOpen ? "Hide certificates" : "View certificates"}
                    <ChevronDown className={isOpen ? "is-open" : ""} size={16} aria-hidden="true" />
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
