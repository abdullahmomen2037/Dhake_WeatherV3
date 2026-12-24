// Ported by Studio from the agreed design .studio/designs/parts/header.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import "./HeaderPart.css";

export function HeaderPart({ onNavigate, current }: { onNavigate?: (path: string) => void; current?: string }) {
  const isActive = (path: string) => (current === path ? "page" : undefined);
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-part-header" data-part-root="header" style={{ display: "contents" }}>
      <header className="wt-head">
        <div className="ds-bar wt-head-bar">
          <a href="/" className="wt-brand" data-goto="home" onClick={goTo("/")}>Generate a simple daily</a>
          <nav className="wt-nav" aria-label="Pages">
            <a href="/" data-goto="home" aria-current={isActive("/")} onClick={goTo("/")}>Home</a>
            {" "}
            <a href="/week-ahead" data-goto="week-ahead" aria-current={isActive("/week-ahead")} onClick={goTo("/week-ahead")}>Week ahead</a>
            {" "}
            <a href="/about" data-goto="about" aria-current={isActive("/about")} onClick={goTo("/about")}>About Dhaka's weather</a>
            {" "}
            <a href="/contact" data-goto="contact" aria-current={isActive("/contact")} onClick={goTo("/contact")}>Contact</a>
          </nav>
          <span className="ds-spacer" />
          <details className="ds-menu ds-only-narrow">
            <summary className="ds-menu-button" aria-label="Open the menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="20" height="20">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="ds-menu-list">
              <a href="/" data-goto="home" aria-current={isActive("/")} onClick={goTo("/")}>Home</a>
              {" "}
              <a href="/week-ahead" data-goto="week-ahead" aria-current={isActive("/week-ahead")} onClick={goTo("/week-ahead")}>Week ahead</a>
              {" "}
              <a href="/about" data-goto="about" aria-current={isActive("/about")} onClick={goTo("/about")}>About Dhaka's weather</a>
              {" "}
              <a href="/contact" data-goto="contact" aria-current={isActive("/contact")} onClick={goTo("/contact")}>Contact</a>
              <div className="ds-theme-switch" role="group" aria-label="Colour mode">
                <button className="ds-active" aria-label="Light">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                </button>
                {" "}
                <button aria-label="Dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                  </svg>
                </button>
                {" "}
                <button aria-label="Auto">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 4v16" />
                    <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
                  </svg>
                </button>
              </div>
            </div>
          </details>
        </div>
        <div className="ds-bar" style={{ paddingTop: "0", paddingBottom: "0" }}>
          <hr className="wt-rule" />
          <hr className="wt-rule-thin" />
        </div>
        <div className="ds-bar wt-head-foot ds-only-wide">
          <div className="ds-theme-switch" role="group" aria-label="Colour mode">
            <button className="ds-active" aria-label="Light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            </button>
            {" "}
            <button aria-label="Dark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
              </svg>
            </button>
            {" "}
            <button aria-label="Auto">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 4v16" />
                <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
