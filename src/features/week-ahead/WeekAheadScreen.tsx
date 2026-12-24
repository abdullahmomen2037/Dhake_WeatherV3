import type { MouseEvent } from "react";
import { today, weekAhead, weekSummary } from "../../content/weather";
import "./WeekAheadScreen.css";

export function WeekAheadScreen({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="studio-screen-week-ahead">
      <div className="ds-page wk-head">
        <span className="ds-label-caps">Week ahead</span>
        <h1 className="ds-h1 wk-title">The five days after {today.written}</h1>
        <p className="ds-text ds-muted wk-lead">{weekSummary}</p>
        <div className="wk-rule" aria-hidden="true" />
      </div>
      <div className="ds-page">
        <div className="wk-week">
          {weekAhead.map((day) => (
            <div className="wk-row" key={day.day}>
              <div className="wk-day">
                {day.day}
                <small>{day.date}</small>
              </div>
              <div className="wk-words">{day.words}</div>
              <div className="wk-temp">
                <span className="wk-hi">{day.high} °C</span>
                <span className="wk-lo">/ {day.low} °C</span>
              </div>
            </div>
          ))}
        </div>
        <div className="ds-page wk-back-wrap">
          <a href="/" className="wk-back ds-btn ds-btn-secondary" onClick={goTo("/")}>
            Home
          </a>
        </div>
        <p className="ds-text ds-muted wk-note">
          The five days stay as written until the owner asks for an update.
        </p>
      </div>
    </div>
  );
}
