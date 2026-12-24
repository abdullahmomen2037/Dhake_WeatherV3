// Ported by Studio from the agreed design .studio/designs/screens/home.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import { FooterPart } from "../../app/layout/FooterPart";
import "./HomeScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type HomeScreenSituation = "normal" | "empty" | "error";

export function HomeScreen({ situation = "normal", onNavigate }: { situation?: HomeScreenSituation; onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-screen-home" style={{ display: "contents" }}>
      <main data-screen="home">
        <div className="ds-page hm-masthead">
          <div className="hm-mast-row">
            <a href="/" className="hm-mast-brand" data-goto="home" onClick={goTo("/")}><em>Dhaka</em> Weather</a>
            <div className="hm-switches">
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
          </div>
          <div className="hm-double-rule" aria-hidden="true" />
          <nav className="hm-nav" aria-label="Pages">
            <a href="/" data-goto="home" aria-current="page" onClick={goTo("/")}>Home</a>
            {" "}
            <a href="/week-ahead" data-goto="week-ahead" onClick={goTo("/week-ahead")}>Week ahead</a>
            {" "}
            <a href="/about" data-goto="about" onClick={goTo("/about")}>About Dhaka's weather</a>
            {" "}
            <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>Contact</a>
          </nav>
          <div className="hm-double-rule" aria-hidden="true" />
        </div>
        {situation === "empty" ? (
          <section data-state="empty">
            <div className="ds-page" style={{ paddingBottom: "0" }}>
              <div className="ds-page-head">
                <div>
                  <span className="ds-label-caps">Today</span>
                  <h1 className="ds-h1" style={{ marginTop: "8px" }}>Home</h1>
                  <p className="ds-text ds-muted">Today's Dhaka weather will appear here.</p>
                </div>
              </div>
            </div>
            <div className="ds-page ds-section">
              <div className="ds-empty">
                <div className="ds-empty-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                </div>
                <h2 className="ds-h3">No forecast written yet</h2>
                <p className="ds-text ds-muted">The day and date, the weather line and the figures are written in when the owner updates the page. Until then, the Week ahead page shows what was last written.</p>
                <a href="/week-ahead" className="ds-btn" data-goto="week-ahead" onClick={goTo("/week-ahead")}>Week ahead</a>
              </div>
            </div>
          </section>
        ) : null}
        {situation === "error" ? (
          <section data-state="error">
            <div className="ds-page" style={{ paddingBottom: "0" }}>
              <div className="ds-page-head">
                <div>
                  <span className="ds-label-caps">Today</span>
                  <h1 className="ds-h1" style={{ marginTop: "8px" }}>Home</h1>
                  <p className="ds-text ds-muted">Today's Dhaka weather could not be loaded.</p>
                </div>
              </div>
            </div>
            <div className="ds-page ds-section">
              <div className="ds-notice ds-notice-danger">The page could not be loaded. Check your connection and try again.</div>
            </div>
          </section>
        ) : null}
        {situation !== "empty" && situation !== "error" ? (
          <div>
            <div className="ds-page" style={{ paddingBottom: "0" }}>
              <div className="hm-rubric">
                <span className="hm-issue" data-sample="">Issue no. 142</span>
                {" "}
                <span className="ds-label-caps" data-sample="">Written Thursday 12 June</span>
                {" "}
                <span className="ds-spacer" style={{ flex: "1" }} />
                {" "}
                <span className="ds-label-caps">Dhaka, Bangladesh · 23.81° N, 90.41° E</span>
              </div>
            </div>
            <div className="ds-page" style={{ paddingBottom: "0" }}>
              <div className="hm-grid">
                <div className="hm-hang">
                  <span className="ds-label-caps">Today</span>
                </div>
                <div className="hm-main">
                  <h1 className="hm-headline" data-sample="">Thursday 12 June: hot and humid, storms by late afternoon</h1>
                </div>
              </div>
            </div>
            <div className="ds-page" style={{ paddingBottom: "0" }}>
              <div className="hm-grid hm-section" style={{ paddingTop: "calc(24px * var(--space-scale, 1))" }}>
                <div className="hm-hang">
                  <span className="hm-hang-label">The figures</span>
                  <p className="hm-note">One high, one low, the rain chance and the humidity, as written for this day.</p>
                </div>
                <div className="hm-main">
                  <div className="hm-figures">
                    <div className="hm-fig">
                      <span className="ds-label-caps">High</span>
                      {" "}
                      <span className="hm-fig-val">
                        <span data-sample="">34</span>
                        <span className="hm-fig-unit"> °C</span>
                      </span>
                    </div>
                    <div className="hm-fig">
                      <span className="ds-label-caps">Low</span>
                      {" "}
                      <span className="hm-fig-val">
                        <span data-sample="">27</span>
                        <span className="hm-fig-unit"> °C</span>
                      </span>
                    </div>
                    <div className="hm-fig">
                      <span className="ds-label-caps">Rain chance</span>
                      {" "}
                      <span className="hm-fig-val hm-fig-rain">
                        <span data-sample="">70</span>
                        <span className="hm-fig-unit"> %</span>
                      </span>
                    </div>
                    <div className="hm-fig">
                      <span className="ds-label-caps">Humidity</span>
                      {" "}
                      <span className="hm-fig-val">
                        <span data-sample="">82</span>
                        <span className="hm-fig-unit"> %</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ds-page" style={{ paddingBottom: "0" }}>
              <div className="hm-grid hm-section">
                <div className="hm-hang">
                  <span className="hm-hang-label">What to plan for</span>
                </div>
                <div className="hm-main">
                  <div className="hm-two">
                    <div>
                      <p className="hm-dropcap" data-sample="">Carry a folding umbrella for the afternoon; storms tend to build after four and pass within the hour. Drink water before you set out, not only when you feel thirsty.</p>
                    </div>
                    <div>
                      <div className="hm-plate">
                        <svg viewBox="0 0 220 150" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
                          {" "}
                          <circle cx="162" cy="44" r="20" />
                          {" "}
                          <path d="M162 12v10M162 66v10M130 44h10M184 44h10M139 21l7 7M178 60l7 7M139 67l7-7M178 28l7-7" />
                          {" "}
                          <path d="M20 78h100c18 0 32 14 32 30H20" />
                          {" "}
                          <path d="M40 78v-8c0-10 8-16 18-16h24c10 0 18 6 18 16v8" />
                          {" "}
                          <path d="M74 108v10a8 8 0 0 1-16 0" />
                          {" "}
                          <path d="M118 108v8a6 6 0 0 1-12 0M132 108v10a6 6 0 0 1-12 0" />
                          {" "}
                          <path d="M12 134h196" />
                          {" "}
                        </svg>
                        <figcaption>A storm over the Buriganga, drawn from the day's note.</figcaption>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ds-page" style={{ paddingBottom: "0" }}>
              <div className="hm-grid hm-section">
                <div className="hm-hang">
                  <span className="hm-hang-label">Also in this issue</span>
                </div>
                <div className="hm-main">
                  <div className="hm-rule" aria-hidden="true" />
                  <h2 className="ds-h2" style={{ margin: "0 0 calc(4px * var(--space-scale, 1))" }}>The days after</h2>
                  <p className="ds-text ds-muted" style={{ fontFamily: "var(--font-sans)", fontSize: "15px", margin: "0 0 calc(16px * var(--space-scale, 1))" }}>The next five days in Dhaka, written as a short list. A wet week, on the whole.</p>
                  <div className="hm-week">
                    <div className="hm-week-row">
                      <div className="hm-week-day" data-sample="">Friday<small>13 June</small></div>
                      <div className="hm-week-words" data-sample="">Heavy showers, clearing by evening</div>
                      <div className="hm-week-temp" data-sample="">33° <span>/ 26°</span></div>
                    </div>
                    <div className="hm-week-row">
                      <div className="hm-week-day" data-sample="">Saturday<small>14 June</small></div>
                      <div className="hm-week-words" data-sample="">Overcast, a thunderstorm after lunch</div>
                      <div className="hm-week-temp" data-sample="">32° <span>/ 26°</span></div>
                    </div>
                    <div className="hm-week-row">
                      <div className="hm-week-day" data-sample="">Sunday<small>15 June</small></div>
                      <div className="hm-week-words" data-sample="">Steady rain through the morning</div>
                      <div className="hm-week-temp" data-sample="">31° <span>/ 25°</span></div>
                    </div>
                    <div className="hm-week-row">
                      <div className="hm-week-day" data-sample="">Monday<small>16 June</small></div>
                      <div className="hm-week-words" data-sample="">Hot and hazy, light winds</div>
                      <div className="hm-week-temp" data-sample="">35° <span>/ 27°</span></div>
                    </div>
                    <div className="hm-week-row">
                      <div className="hm-week-day" data-sample="">Tuesday<small>17 June</small></div>
                      <div className="hm-week-words" data-sample="">Cloud building, rain by night</div>
                      <div className="hm-week-temp" data-sample="">33° <span>/ 26°</span></div>
                    </div>
                  </div>
                  <a href="/week-ahead" className="hm-more" data-goto="week-ahead" onClick={goTo("/week-ahead")}>Week ahead</a>
                </div>
              </div>
            </div>
            <div className="ds-page" style={{ paddingBottom: "0" }}>
              <div className="hm-grid hm-section">
                <div className="hm-hang">
                  <span className="hm-hang-label">Elsewhere</span>
                </div>
                <div className="hm-main">
                  <div className="hm-two">
                    <div className="hm-aside">
                      <h2>About Dhaka's weather</h2>
                      <p>Dhaka is hot, wet and never cold for long. Three seasons, what each means for a visitor, and what to carry.</p>
                      <a href="/about" data-goto="about" onClick={goTo("/about")}>About Dhaka's weather</a>
                    </div>
                    <div className="hm-aside">
                      <h2>Contact</h2>
                      <p>A correction to the words above, or a question about the city? Write to the editors and we will read it.</p>
                      <a href="/contact" data-goto="contact" onClick={goTo("/contact")}>Contact</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ds-page" style={{ paddingBottom: "0" }}>
              <div className="hm-grid hm-closing">
                <div className="hm-hang">
                  <span className="hm-hang-label">Updated by hand</span>
                </div>
                <div className="hm-main">
                  <h2>The page keeps showing the last day written until the owner asks for an update.</h2>
                  <p>These words and figures are written into the page, not pulled from a live weather feed. If something looks out of date, tell the editors.</p>
                  <div className="hm-btn-row">
                    <button className="ds-btn" data-goto="contact" onClick={goTo("/contact")}>Contact</button>
                    {" "}
                    <button className="ds-btn ds-btn-secondary" data-goto="week-ahead" onClick={goTo("/week-ahead")}>Week ahead</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
        <div className="ds-page hm-foot" style={{ paddingBottom: "0" }}>
          <FooterPart onNavigate={onNavigate} />
        </div>
      </main>
    </div>
  );
}
