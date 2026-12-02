import { useState } from "react";
import { ArrowUpRight, Mail, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const socialLinks = [
  { href: "https://github.com/Imaludayanga6", label: "GitHub", icon: FaGithub },
  { href: "https://www.linkedin.com/in/imal-udayanga-b13631269", label: "LinkedIn", icon: FaLinkedin },
];

const Contact = () => {
  const [submitStatus, setSubmitStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitStatus("loading");
    const form = event.currentTarget;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Submission failed");
      setSubmitStatus("success");
      form.reset();
    } catch {
      setSubmitStatus("error");
    }
  };

  return (
    <section id="contact" className="section-section section-contact" aria-labelledby="contact-heading">
      <div className="container">
        <header className="section-heading section-heading-split">
          <div>
            <p className="eyebrow"><span className="section-index">08</span> Get in touch</p>
            <h2 id="contact-heading" className="section-title">
              <span className="heading-line-mask"><span className="heading-line">Have a good</span></span>
              <span className="heading-line-mask"><span className="heading-line">problem to solve?</span></span>
            </h2>
          </div>
          <p className="section-introduction">I am open to Software Engineering opportunities, internships, graduate roles, and collaborative development projects.</p>
        </header>

        <div className="contact-layout">
          <aside className="contact-aside">
            <p className="contact-aside-intro">Feel free to get in touch to discuss an opportunity or project. I would be glad to hear from you.</p>

            <a className="contact-detail" href="mailto:imaludayanga6@gmail.com">
              <span className="contact-detail-icon"><Mail size={18} aria-hidden="true" /></span>
              <span><small>Email</small><strong>imaludayanga6@gmail.com</strong></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="contact-detail" href="tel:+94712841611">
              <span className="contact-detail-icon"><Phone size={18} aria-hidden="true" /></span>
              <span><small>Phone</small><strong>+94 71 284 1611</strong></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <div className="contact-social-block">
              <p className="micro-label">Professional profiles</p>
              <div className="contact-social-list">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit my ${label} profile`}>
                    <Icon aria-hidden="true" /> {label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-code-note" aria-label="Decorative contact code snippet">
              <span className="contact-code-label"><i /> contact.ts</span>
              <code><b>const</b> email = <em>&quot;imaludayanga6@gmail.com&quot;</em>;</code>
              <code><b>const</b> openToWork = <strong>true</strong>;</code>
            </div>
          </aside>

          <form action="https://getform.io/f/aroopneb" method="POST" className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading">
              <span className="micro-label">SEND A MESSAGE <i> / </i> 01</span>
              <h3>Let&apos;s start a conversation.</h3>
              <p>Fill in the form and I will get back to you as soon as possible.</p>
            </div>
            <input type="hidden" name="_gotcha" tabIndex="-1" autoComplete="off" />

            <div className="contact-form-grid">
              <div className="contact-field">
                <label htmlFor="contact-name">Name</label>
                <input type="text" id="contact-name" name="name" autoComplete="name" required placeholder="Your name" />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">Email</label>
                <input type="email" id="contact-email" name="email" autoComplete="email" required placeholder="yourname@email.com" />
              </div>
            </div>
            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input type="text" id="contact-subject" name="subject" required placeholder="Software engineering opportunity" />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" required placeholder="Tell me about the opportunity or project..." />
            </div>

            {submitStatus === "success" && <p className="contact-status success" role="status">Thanks — your message has been sent successfully.</p>}
            {submitStatus === "error" && <p className="contact-status error" role="alert">Sorry — your message could not be sent. Please try again or email me directly.</p>}
            <button type="submit" className="contact-submit-button" disabled={submitStatus === "loading"}>
              {submitStatus === "loading" ? "Sending..." : "Send message"}
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
