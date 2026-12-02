import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import PropTypes from "prop-types";

const PortfolioIntro = ({ onEnterStart, onComplete }) => {
  const introRef = useRef(null);
  const exploreRef = useRef(null);
  const timelineRef = useRef(null);
  const enterRef = useRef(null);
  const enteredRef = useRef(false);
  const cleanupInputRef = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const revealTimeline = gsap.timeline();
    revealTimeline
      .fromTo(".intro-overline", { y: 8, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.42,
        ease: "power2.out",
      })
      .fromTo(".intro-brand-name", { yPercent: 115 }, {
        yPercent: 0,
        duration: 0.8,
        ease: "power4.out",
      }, "-=0.16")
      .fromTo(".intro-brand-role", { y: 12, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.52,
        ease: "power2.out",
      }, "-=0.36")
      .fromTo(".intro-actions", { y: 12, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.5,
        ease: "power2.out",
      }, "-=0.16")
      .fromTo(".intro-scroll-cue", { y: -7, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.42,
        ease: "power2.out",
      }, "-=0.12");

    return () => {
      revealTimeline.kill();
      timelineRef.current?.kill();
    };
  }, { scope: introRef });

  useEffect(() => {
    exploreRef.current?.focus();
    const enter = () => {
      if (enteredRef.current) return;
      enteredRef.current = true;
      cleanupInputRef.current?.();
      cleanupInputRef.current = null;
      onEnterStart();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        onComplete();
        return;
      }

      timelineRef.current = gsap.timeline({ onComplete })
        .to(".intro-center", {
          y: -28,
          autoAlpha: 0,
          duration: 0.32,
          ease: "power2.in",
        })
        .to(introRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        }, "-=0.08")
        .to(".intro-ambient", {
          scale: 0.86,
          autoAlpha: 0,
          duration: 0.74,
          ease: "power2.in",
        }, "<+=0.06");
    };
    enterRef.current = enter;

    let touchStartY = null;
    const onWheel = (event) => {
      if (event.deltaY <= 0) return;
      event.preventDefault();
      enter();
    };
    const onTouchStart = (event) => {
      touchStartY = event.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (event) => {
      if (touchStartY !== null && event.touches[0]?.clientY < touchStartY) {
        event.preventDefault();
      }
    };
    const onTouchEnd = (event) => {
      const endY = event.changedTouches[0]?.clientY;
      if (touchStartY !== null && endY !== undefined && touchStartY - endY > 36) enter();
      touchStartY = null;
    };
    const onKeyDown = (event) => {
      if (["Enter", " ", "ArrowDown"].includes(event.key)) {
        event.preventDefault();
        enter();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown, true);

    const cleanup = () => {
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown, true);
    };
    cleanupInputRef.current = cleanup;

    return () => {
      cleanup();
      cleanupInputRef.current = null;
      enterRef.current = null;
    };
  }, [onComplete, onEnterStart]);

  return (
    <div
      ref={introRef}
      className="portfolio-intro"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
    >
      <div className="intro-ambient intro-ambient-one" aria-hidden="true" />
      <div className="intro-ambient intro-ambient-two" aria-hidden="true" />
      <div className="intro-center">
        <p className="intro-overline"><span>01</span> Developer Portfolio <i>/</i> Sri Lanka</p>
        <div className="intro-brand-mask">
          <p id="intro-title" className="intro-brand-name">IMAL<span>.</span></p>
        </div>
        <p className="intro-brand-role">Software Engineer</p>
        <div className="intro-actions">
          <button ref={exploreRef} className="intro-explore" type="button" onClick={() => enterRef.current?.()}>
            Explore Portfolio <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
      <button
        className="intro-scroll-cue"
        type="button"
        aria-label="Scroll to explore the portfolio"
        onClick={() => enterRef.current?.()}
      >
        <span>Scroll to Explore</span>
        <span className="intro-down-arrow" aria-hidden="true">↓</span>
      </button>
      <span className="intro-footer" aria-hidden="true">PERSONAL PORTFOLIO <i> / </i> 2026</span>
    </div>
  );
};

PortfolioIntro.propTypes = {
  onEnterStart: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
};

export default PortfolioIntro;
