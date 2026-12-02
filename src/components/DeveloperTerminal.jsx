import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Terminal, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const commandOutput = {
  help: [
    "Available commands:",
    "whoami · about · skills · experience · projects",
    "education · certifications · contact · clear · exit",
  ],
  whoami: ["Imal Udayanga — Software Engineer", "Final-year Information Technology undergraduate at SLIIT."],
  about: [
    "I build reliable, maintainable, and user-friendly software.",
    "My experience includes full-stack and enterprise application development.",
  ],
  skills: [
    "Frontend: HTML, CSS, JavaScript, React.js, Tailwind CSS",
    "Backend: ASP.NET Core, C#, Node.js, Python, Java",
    "Mobile & programming: Kotlin, C++, C",
    "Databases: Oracle Database, MySQL, MongoDB",
    "Tools: Git, Linux",
  ],
  experience: [
    "Software Engineering Intern · Sri Lanka Insurance Corporation (SLIC)",
    "March 2025 – June 2026",
    "Worked with React.js, ASP.NET Core Web API, Oracle Database, REST APIs, and role-based access control.",
  ],
  projects: [
    "Life Net Dashboard Revamp",
    "Loss Incident Reporting System",
    "Gym Microservices System",
    "Skill-Share Learning Platform",
    "Vehicle Service Management System",
    "Multitask Mobile Application",
    "Online Property Management System",
  ],
  education: [
    "B.Sc. (Hons) in Information Technology",
    "Sri Lanka Institute of Information Technology (SLIIT) · 2022–Present",
  ],
  certifications: [
    "Introduction to MEAN Stack · Simplilearn",
    ".NET Fundamentals · Great Learning",
    "Foundational C# with Microsoft",
    "MongoDB Node.js Developer Path",
    "MongoDB CRUD Operations: Insert and Find Documents",
    "MongoDB CRUD Operations: Modifying Query Results",
    "MongoDB CRUD Operations: Replace and Delete Documents",
    "MongoDB Data Modeling Intro",
  ],
  contact: [
    "Email: imaludayanga6@gmail.com",
    "Phone: +94 71 284 1611",
    "GitHub: github.com/Imaludayanga6",
    "LinkedIn: linkedin.com/in/imal-udayanga-b13631269",
  ],
};

const knownCommands = new Set([
  ...Object.keys(commandOutput),
  "clear",
  "exit",
]);

const DeveloperTerminal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState([]);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const launcherRef = useRef(null);
  const backdropRef = useRef(null);
  const terminalRef = useRef(null);
  const inputRef = useRef(null);
  const outputRef = useRef(null);
  const closingRef = useRef(false);
  const closeTerminalRef = useRef(null);

  const closeTerminal = () => {
    if (!isOpen || closingRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsOpen(false);
      window.setTimeout(() => launcherRef.current?.focus(), 0);
      return;
    }
    closingRef.current = true;
    setIsClosing(true);
  };
  closeTerminalRef.current = closeTerminal;

  useGSAP(() => {
    if (!isOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const backdrop = backdropRef.current;
    const terminal = terminalRef.current;
    if (!backdrop || !terminal) return;

    const timeline = gsap.timeline({
      onComplete: () => {
        if (!isClosing) return;
        setIsOpen(false);
        setIsClosing(false);
        closingRef.current = false;
        window.setTimeout(() => launcherRef.current?.focus(), 0);
      },
    });

    if (isClosing) {
      timeline
        .to(terminal, { y: 14, scale: 0.985, autoAlpha: 0, duration: 0.18, ease: "power2.in" })
        .to(backdrop, { autoAlpha: 0, duration: 0.18, ease: "power1.in" }, "<");
    } else {
      timeline
        .fromTo(backdrop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: "power1.out" })
        .fromTo(terminal, { y: 18, scale: 0.98, autoAlpha: 0 }, {
          y: 0, scale: 1, autoAlpha: 1, duration: 0.34, ease: "power3.out",
        }, "<")
        .fromTo(".terminal-welcome", { clipPath: "inset(0 100% 0 0)" }, {
          clipPath: "inset(0 0% 0 0)", duration: 0.42, ease: "none",
        }, "+=0.06");
    }

    return () => timeline.kill();
  }, { scope: backdropRef, dependencies: [isOpen, isClosing], revertOnUpdate: true });

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (isOpen) closeTerminalRef.current?.();
        else setIsOpen(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [isOpen]);

  useEffect(() => {
    const closeForIntroReplay = () => {
      closingRef.current = false;
      setIsClosing(false);
      setIsOpen(false);
    };
    window.addEventListener("portfolio:replay-intro", closeForIntroReplay);
    return () => window.removeEventListener("portfolio:replay-intro", closeForIntroReplay);
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    outputRef.current?.scrollTo({
      top: outputRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [entries]);

  const handleTerminalKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeTerminal();
      return;
    }

    if (event.key === "Tab") {
      const focusable = event.currentTarget
        .closest('[role="dialog"]')
        ?.querySelectorAll('button:not([disabled]), input:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    if (event.target !== inputRef.current) return;

    if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex = Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex] ?? "");
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = Math.min(history.length, historyIndex + 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex] ?? "");
    }
  };

  const runCommand = (event) => {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    setInput("");
    if (!command) return;

    if (command === "clear") {
      setEntries([]);
    } else if (command === "exit") {
      closeTerminal();
    } else {
      const output = knownCommands.has(command)
        ? commandOutput[command]
        : [`Command not found: ${command}. Type "help" to see available commands.`];
      setEntries((current) => [...current, { command, output }]);
    }

    setHistory((current) => [...current, command]);
    setHistoryIndex(history.length + 1);
  };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        className="terminal-launcher"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-label="Open developer terminal (Ctrl+K)"
        title="Developer terminal · Ctrl+K"
      >
        <Terminal size={17} aria-hidden="true" />
        <span>Terminal</span>
        <kbd>Ctrl K</kbd>
      </button>

      {isOpen && createPortal(
        <div
          ref={backdropRef}
          className={`terminal-backdrop${isClosing ? " is-closing" : ""}`}
          onMouseDown={(event) => {
            if (!isClosing && event.target === event.currentTarget) closeTerminal();
          }}
        >
          <section
            ref={terminalRef}
            className="developer-terminal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="terminal-title"
            onKeyDown={handleTerminalKeyDown}
          >
            <header className="terminal-header">
              <div className="terminal-heading">
                <span className="terminal-status-dot" aria-hidden="true" />
                <h2 id="terminal-title">Developer terminal</h2>
                <span className="terminal-path">~/imal-udayanga</span>
              </div>
              <button
                type="button"
                className="terminal-close"
                onClick={closeTerminal}
                aria-label="Close developer terminal"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </header>

            <div className="terminal-output" ref={outputRef} aria-live="polite" aria-relevant="additions">
              <p className="terminal-welcome">
                A small window into my work. Type <code>help</code> to explore.
              </p>
              {entries.map(({ command, output }, index) => (
                <div className="terminal-entry" key={`${index}-${command}`}>
                  <p className="terminal-command"><span aria-hidden="true">›</span> {command}</p>
                  <div className="terminal-response">
                    {output.map((line) => <p key={line}>{line}</p>)}
                  </div>
                </div>
              ))}
            </div>

            <form className="terminal-prompt" onSubmit={runCommand}>
              <label className="terminal-prompt-symbol" htmlFor="terminal-command-input" aria-hidden="true">›</label>
              <input
                id="terminal-command-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck="false"
                aria-label="Enter a portfolio terminal command"
                placeholder="Type a command…"
              />
              <button type="submit">Run</button>
            </form>
            <p className="terminal-hint">↑ / ↓ command history <span>·</span> Esc to close</p>
          </section>
        </div>,
        document.body
      )}
    </>
  );
};

export default DeveloperTerminal;
