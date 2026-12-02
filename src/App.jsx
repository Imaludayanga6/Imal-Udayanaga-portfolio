import { useCallback, useEffect, useRef, useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skill from "./components/Skill";
import Journey from "./components/Journey";
import Education from "./components/Education";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certificates from "./components/Certificates";
import PortfolioIntro from "./components/PortfolioIntro";
import PropTypes from "prop-types";

import "./App.css";

import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const LenisScrollTriggerBridge = ({ introVisible }) => {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return undefined;
    const syncScrollTrigger = () => ScrollTrigger.update();
    lenis.on("scroll", syncScrollTrigger);
    return () => lenis.off("scroll", syncScrollTrigger);
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return undefined;
    if (introVisible) lenis.stop();
    else lenis.start();
    return () => {
      if (introVisible) lenis.start();
    };
  }, [introVisible, lenis]);

  useEffect(() => {
    if (!lenis) return undefined;
    const scrollToTop = () => lenis.scrollTo(0, { immediate: true, force: true });
    window.addEventListener("portfolio:scroll-top", scrollToTop);
    return () => window.removeEventListener("portfolio:scroll-top", scrollToTop);
  }, [lenis]);

  return null;
};

LenisScrollTriggerBridge.propTypes = {
  introVisible: PropTypes.bool.isRequired,
};

const App = () => {
  const appRef = useRef(null);
  const focusHomeAfterIntroRef = useRef(false);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [introVisible, setIntroVisible] = useState(() => {
    const directSectionLink = Boolean(window.location.hash);
    const replayIntro = import.meta.env.DEV
      && new URLSearchParams(window.location.search).get("intro") === "1";
    return !prefersReducedMotion
      && !directSectionLink
      && (replayIntro || sessionStorage.getItem("portfolio-intro-seen") !== "true");
  });
  const [heroAnimationReady, setHeroAnimationReady] = useState(() => !introVisible);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    return savedTheme === "dark" || savedTheme === "light" ? savedTheme : "dark";
  });

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark");
  };

  const completeIntro = useCallback(() => {
    focusHomeAfterIntroRef.current = true;
    setIntroVisible(false);
  }, []);

  const startPortfolio = useCallback(() => {
    setHeroAnimationReady(true);
  }, []);

  const replayIntro = useCallback(() => {
    window.dispatchEvent(new Event("portfolio:replay-intro"));
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
    sessionStorage.removeItem("portfolio-intro-seen");
    window.dispatchEvent(new Event("portfolio:scroll-top"));
    focusHomeAfterIntroRef.current = false;
    setHeroAnimationReady(false);
    setIntroVisible(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("portfolio-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!introVisible) return undefined;
    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, [introVisible]);

  useEffect(() => {
    if (!introVisible) sessionStorage.setItem("portfolio-intro-seen", "true");
  }, [introVisible]);

  useEffect(() => {
    if (introVisible || !focusHomeAfterIntroRef.current) return;
    focusHomeAfterIntroRef.current = false;
    const homeHeading = appRef.current?.querySelector("#home h1");
    if (homeHeading) {
      homeHeading.setAttribute("tabindex", "-1");
      homeHeading.focus({ preventScroll: true });
      homeHeading.addEventListener("blur", () => homeHeading.removeAttribute("tabindex"), { once: true });
    }
  }, [introVisible]);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
        document.documentElement.style.setProperty("--scroll-progress", `${progress}%`);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || typeof ResizeObserver === "undefined") return undefined;
    const root = appRef.current;
    if (!root) return undefined;
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [prefersReducedMotion]);

  useGSAP(() => {
    if (!heroAnimationReady || prefersReducedMotion) return;

    const hero = appRef.current?.querySelector(".hero-section");
    const heroTimeline = gsap.timeline();

    heroTimeline
      .fromTo(".site-header", { y: -22, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.52, ease: "power3.out",
      })
      .fromTo(".hero-eyebrow", { x: -12, autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 0.38, ease: "power2.out",
      }, "-=0.16")
      .fromTo(".availability", { y: 12, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.38, ease: "power2.out",
      }, "-=0.2")
      .fromTo(".hero-name-line", { yPercent: 110 }, {
        yPercent: 0, duration: 0.68, stagger: 0.1, ease: "power4.out",
      }, "-=0.08")
      .fromTo(".hero-role-line", { yPercent: 110 }, {
        yPercent: 0, duration: 0.56, stagger: 0.09, ease: "power4.out",
      }, "-=0.27")
      .fromTo(".hero-portrait", { clipPath: "inset(0 0 100% 0)", autoAlpha: 0.8 }, {
        clipPath: "inset(0 0 0% 0)", autoAlpha: 1, duration: 0.8, ease: "power3.inOut",
      }, "-=0.34")
      .fromTo(".hero-portrait img", { scale: 1.12 }, {
        scale: 1, duration: 1, ease: "power3.out",
      }, "<")
      .fromTo(".hero-description", { y: 18, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.45, ease: "power2.out",
      }, "-=0.4")
      .fromTo(".hero-actions .button", { y: 14, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.09, ease: "power2.out",
      }, "-=0.2")
      .fromTo(".hero-socials a", { y: 8, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.32, stagger: 0.08, ease: "power2.out",
      }, "-=0.16")
      .fromTo(".hero-stack-list span", { y: 10, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.32, stagger: 0.07, ease: "power2.out",
      }, "-=0.1")
      .fromTo(".hero-code-card", { x: 18, y: 14, autoAlpha: 0 }, {
        x: 0, y: 0, autoAlpha: 1, duration: 0.52, ease: "power3.out",
        onStart: () => hero?.querySelector(".hero-code-card")?.classList.add("is-typing"),
      }, "-=0.32")
      .addLabel("codeTyping", "-=0.18")
      .set(".code-line", { clipPath: "inset(0 100% 0 0)" }, "codeTyping")
      .to(".code-line", {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.11,
        stagger: 0.12,
        ease: "none",
        onComplete: () => hero?.querySelector(".hero-code-card")?.classList.remove("is-typing"),
      }, "codeTyping+=0.02");
    if (window.matchMedia("(min-width: 901px)").matches) {
      heroTimeline
        .fromTo(".nav-link", { y: -7, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.32, stagger: 0.035, ease: "power2.out",
        }, 0.18)
        .fromTo(".header-actions > *", { y: -7, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.32, stagger: 0.05, ease: "power2.out",
        }, "<");
    }

    const app = appRef.current;
    const makeScrollTimeline = (trigger, start = "top 86%") => gsap.timeline({
      scrollTrigger: {
        trigger,
        start,
        toggleActions: "play none none none",
        once: true,
      },
    });

    gsap.utils.toArray(".section-heading", app).forEach((heading) => {
      const eyebrow = heading.querySelector(".eyebrow");
      const lines = heading.querySelectorAll(".heading-line");
      const introduction = heading.querySelector(".section-introduction");
      const timeline = makeScrollTimeline(heading);

      if (eyebrow) {
        timeline.fromTo(eyebrow, { x: -12, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.38, ease: "power2.out",
        });
      }
      if (lines.length) {
        timeline.fromTo(lines, { yPercent: 112, rotateX: -8, autoAlpha: 0 }, {
          yPercent: 0,
          rotateX: 0,
          autoAlpha: 1,
          duration: 0.66,
          stagger: 0.09,
          ease: "power3.out",
        }, "-=0.12");
      }
      if (introduction) {
        timeline.fromTo(introduction, { y: 12, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.42, ease: "power2.out",
        }, "-=0.2");
      }
      timeline.set([eyebrow, ...lines, introduction].filter(Boolean), {
        clearProps: "transform,opacity,visibility",
      }, ">");
    });

    const aboutGrid = app.querySelector(".about-bento");
    if (aboutGrid) {
      const tiles = aboutGrid.querySelectorAll(".about-tile");
      const paragraphs = aboutGrid.querySelectorAll(".about-prose p");
      const icons = aboutGrid.querySelectorAll(".tile-topline svg");
      const flowNodes = aboutGrid.querySelectorAll(".about-flow span");
      const flowLines = aboutGrid.querySelectorAll(".about-flow i");
      const counters = aboutGrid.querySelectorAll(".stat-count");
      const timeline = makeScrollTimeline(aboutGrid, "top 82%");

      timeline
        .fromTo(tiles, { y: 30, scale: 0.975, autoAlpha: 0 }, {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.62,
          stagger: 0.085,
          ease: "power3.out",
        })
        .fromTo(paragraphs, { y: 9, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.38, stagger: 0.065, ease: "power2.out",
        }, 0.18)
        .fromTo(icons, { scale: 0.65, rotate: -12, autoAlpha: 0 }, {
          scale: 1, rotate: 0, autoAlpha: 1, duration: 0.42, stagger: 0.07, ease: "back.out(1.7)",
        }, 0.14)
        .fromTo(flowNodes, { y: 8, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.32, stagger: 0.07, ease: "power2.out",
        }, 0.25)
        .fromTo(flowLines, { scaleX: 0 }, {
          scaleX: 1, duration: 0.34, stagger: 0.08, ease: "power2.out",
        }, 0.28);

      counters.forEach((element) => {
        const target = Number(element.dataset.count);
        const count = { value: target };
        timeline.fromTo(count, { value: 0 }, {
          value: target,
          duration: 0.9,
          ease: "power1.out",
          onUpdate: () => { element.textContent = String(Math.round(count.value)); },
        }, 0.24);
      });

      timeline.set([...tiles, ...paragraphs, ...icons, ...flowNodes, ...flowLines], {
        clearProps: "transform,opacity,visibility",
      }, ">");
    }

    const experience = app.querySelector(".experience-timeline");
    if (experience) {
      const entry = experience.querySelector(".experience-entry");
      const timeline = makeScrollTimeline(experience, "top 80%");
      timeline
        .to(experience.querySelector(".experience-timeline-draw"), {
          scaleY: 1, duration: 0.9, ease: "power2.out",
        })
        .fromTo(entry, { x: 22, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.68, ease: "power3.out",
        }, 0.12)
        .fromTo(experience.querySelector(".experience-marker"), { scale: 0.6, autoAlpha: 0 }, {
          scale: 1, autoAlpha: 1, duration: 0.38, ease: "back.out(1.7)",
        }, 0.24)
        .fromTo(experience.querySelectorAll(".experience-meta > *"), { y: 9, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.34, stagger: 0.07, ease: "power2.out",
        }, 0.3)
        .fromTo(experience.querySelectorAll(".experience-title-block > *"), { y: 10, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.38, stagger: 0.075, ease: "power2.out",
        }, 0.4)
        .fromTo(experience.querySelectorAll(".experience-projects li"), { x: 10, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.34, stagger: 0.08, ease: "power2.out",
        }, 0.48)
        .fromTo(experience.querySelectorAll(".experience-tech span"), { y: 8, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.3, stagger: 0.055, ease: "power2.out",
        }, 0.62)
        .set(entry, { clearProps: "transform,opacity,visibility" }, ">");
    }

    const skillGrid = app.querySelector(".skills-bento-grid");
    if (skillGrid) {
      const categories = skillGrid.querySelectorAll(".skill-category");
      const cards = skillGrid.querySelectorAll(".skill-card");
      const icons = skillGrid.querySelectorAll(".skill-icon-box");
      const timeline = makeScrollTimeline(skillGrid, "top 82%");
      timeline
        .fromTo(categories, { y: 26, scale: 0.985, autoAlpha: 0 }, {
          y: 0, scale: 1, autoAlpha: 1, duration: 0.58, stagger: 0.09, ease: "power3.out",
        })
        .fromTo(cards, { y: 9, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.34, stagger: 0.028, ease: "power2.out",
        }, 0.18)
        .fromTo(icons, { scale: 0.72, rotate: -8 }, {
          scale: 1, rotate: 0, duration: 0.36, stagger: 0.035, ease: "back.out(1.6)",
        }, 0.2)
        .set([...categories, ...cards, ...icons], {
          clearProps: "transform,opacity,visibility",
        }, ">");
    }

    const educationRecord = app.querySelector(".education-record");
    if (educationRecord) {
      const timeline = makeScrollTimeline(educationRecord);
      timeline
        .to(educationRecord.querySelector(".education-timeline-draw"), {
          scaleY: 1, duration: 0.82, ease: "power2.out",
        })
        .fromTo(educationRecord, { y: 24, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.62, ease: "power3.out",
        }, 0.1)
        .fromTo(educationRecord.querySelector(".education-mark"), { scale: 0.7, rotate: -9 }, {
          scale: 1, rotate: 0, duration: 0.42, ease: "back.out(1.7)",
        }, "-=0.34")
        .fromTo(educationRecord.querySelectorAll(".education-side > *, .education-main > *"), { y: 9, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.34, stagger: 0.055, ease: "power2.out",
        }, "-=0.24")
        .fromTo(educationRecord.querySelectorAll(".education-focus li"), { y: 7, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.28, stagger: 0.05, ease: "power2.out",
        }, "-=0.12")
        .set(educationRecord, { clearProps: "transform,opacity,visibility" }, ">");
    }

    const credentials = app.querySelector(".credential-list");
    if (credentials) {
      const rows = credentials.querySelectorAll(".credential-row");
      const timeline = makeScrollTimeline(credentials, "top 84%");
      timeline
        .fromTo(rows, { x: 18, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.52, stagger: 0.095, ease: "power3.out",
        })
        .fromTo(credentials.querySelectorAll(".credential-icon"), { scale: 0.7, rotate: -8 }, {
          scale: 1, rotate: 0, duration: 0.36, stagger: 0.07, ease: "back.out(1.6)",
        }, 0.08)
        .fromTo(credentials.querySelectorAll(".credential-link"), { x: 8, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.32, stagger: 0.06, ease: "power2.out",
        }, 0.16)
        .set(rows, { clearProps: "transform,opacity,visibility" }, ">");
    }

    const contact = app.querySelector(".contact-layout");
    if (contact) {
      const timeline = makeScrollTimeline(contact, "top 82%");
      timeline
        .fromTo(contact.querySelector(".contact-aside-intro"), { y: 12, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.4, ease: "power2.out",
        })
        .fromTo(contact.querySelectorAll(".contact-detail"), { x: -10, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.38, stagger: 0.08, ease: "power2.out",
        }, "-=0.18")
        .fromTo(contact.querySelector(".contact-social-block"), { y: 10, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.36, ease: "power2.out",
        }, "-=0.12")
        .fromTo(contact.querySelector(".contact-form"), { x: 20, scale: 0.99, autoAlpha: 0 }, {
          x: 0, scale: 1, autoAlpha: 1, duration: 0.62, ease: "power3.out",
        }, 0)
        .fromTo(contact.querySelectorAll(".contact-field"), { y: 8, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.32, stagger: 0.055, ease: "power2.out",
        }, 0.2)
        .fromTo(contact.querySelector(".contact-submit-button"), { y: 8, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.34, ease: "power2.out",
        }, 0.42)
        .set(contact.querySelectorAll(".contact-aside-intro, .contact-detail, .contact-social-block, .contact-form, .contact-field, .contact-submit-button"), {
          clearProps: "transform,opacity,visibility",
        }, ">");
    }

    const footer = app.querySelector(".portfolio-footer");
    const footerCta = footer?.querySelector(".footer-cta");
    if (footerCta) {
      const timeline = makeScrollTimeline(footerCta, "top 84%");
      timeline
        .fromTo(footerCta.querySelector(".eyebrow"), { x: -10, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.34, ease: "power2.out",
        })
        .fromTo(footerCta.querySelectorAll(".footer-headline .heading-line"), { yPercent: 112, autoAlpha: 0 }, {
          yPercent: 0, autoAlpha: 1, duration: 0.62, stagger: 0.09, ease: "power3.out",
        }, "-=0.1")
        .fromTo(footerCta.querySelectorAll(".footer-cta-copy > p:not(.eyebrow), .footer-cta-copy .btn"), { y: 10, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.08, ease: "power2.out",
        }, "-=0.18")
        .fromTo(footerCta.querySelectorAll(".footer-terminal > p"), { x: -8, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.32, stagger: 0.08, ease: "power2.out",
        }, 0.15)
        .set(footerCta.querySelectorAll(".eyebrow, .heading-line, .footer-cta-copy > p:not(.eyebrow), .footer-cta-copy .btn, .footer-terminal > p"), {
          clearProps: "transform,opacity,visibility",
        }, ">");
    }

    const footerDirectory = footer?.querySelector(".footer-directory");
    if (footerDirectory) {
      const timeline = makeScrollTimeline(footerDirectory, "top 94%");
      timeline
        .fromTo(footerDirectory.querySelector(".footer-signature"), { x: -12, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.4, ease: "power2.out",
        })
        .fromTo(footerDirectory.querySelectorAll(".footer-link-group nav a"), { y: 7, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.3, stagger: 0.035, ease: "power2.out",
        }, "-=0.15")
        .fromTo(footerDirectory.querySelector(".footer-back-top"), { x: 8, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.32, ease: "power2.out",
        }, "-=0.12")
        .set(footerDirectory.querySelectorAll(".footer-signature, .footer-link-group nav a, .footer-back-top"), {
          clearProps: "transform,opacity,visibility",
        }, ">");
    }

    ScrollTrigger.refresh();
    return () => heroTimeline.kill();
  }, { scope: appRef, dependencies: [heroAnimationReady, prefersReducedMotion], revertOnUpdate: true });

  return (
    <ReactLenis root options={{ smoothWheel: !prefersReducedMotion, smoothTouch: false, duration: 1.1 }}>
      <LenisScrollTriggerBridge introVisible={introVisible} />
      <div
        ref={appRef}
        className={`app ${theme}`}
        onPointerMove={(event) => {
          if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
          appRef.current?.style.setProperty("--pointer-x", `${event.clientX}px`);
          appRef.current?.style.setProperty("--pointer-y", `${event.clientY}px`);
        }}
      >
        <div className="scroll-progress" aria-hidden="true" />
        <div className="background-glow" aria-hidden="true" />
        <div className="content-wrapper" inert={introVisible ? "" : undefined}>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Header theme={theme} onToggleTheme={toggleTheme} />
          <main id="main-content">
            <Hero />
            <About />
            <Journey />
            <Work theme={theme} />
            <Skill />
            <Education />
            <Certificates />
            <Contact />
          </main>
          <Footer onReplayIntro={replayIntro} />
        </div>
        {introVisible && <PortfolioIntro onEnterStart={startPortfolio} onComplete={completeIntro} />}
      </div>
    </ReactLenis>
  );
};

export default App;
