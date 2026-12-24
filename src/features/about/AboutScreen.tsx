import type { MouseEvent } from "react";
import "./AboutScreen.css";

interface Season {
  name: string;
  months: string;
  body: string;
  advice: string;
}

const seasons: Season[] = [
  {
    name: "The hot season",
    months: "March to May",
    body:
      "The heat builds through spring until the air feels close by midday. Skies stay mostly clear, and the afternoons are the hardest part of the day.",
    advice: "Wear light cotton and carry water wherever you go; keep to the shade between noon and three.",
  },
  {
    name: "The monsoon",
    months: "June to September",
    body:
      "Rain arrives in earnest and settles in for months. Showers build through the afternoon, streets flood quickly, and the humidity stays high between storms.",
    advice: "Carry a folding umbrella every day and leave extra time for the roads after heavy rain.",
  },
  {
    name: "The cooler months",
    months: "November to February",
    body:
      "The heat eases and the evenings turn pleasant, though mornings can be misty and cool. This is the gentlest stretch of the year to walk the city.",
    advice: "Bring a light layer for the early morning and the evening, and expect fog on some winter mornings.",
  },
];

export function AboutScreen({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="studio-screen-about">
      <div className="ds-page ab-head">
        <span className="ds-label-caps">About Dhaka's weather</span>
        <h1 className="ds-h1 ab-title">Three seasons, and what each asks of you</h1>
        <p className="ab-opening">
          Dhaka is hot, wet and never cold for long. Its year turns on three broad seasons, and each one
          changes what a visitor should wear, carry and plan.
        </p>
        <div className="ab-rule" aria-hidden="true" />
      </div>
      <div className="ds-page">
        <div className="ab-seasons">
          {seasons.map((season) => (
            <section className="ab-season" key={season.name}>
              <div className="ab-season-hang">
                <h2 className="ab-season-name">{season.name}</h2>
                <span className="ds-label-caps">{season.months}</span>
              </div>
              <div className="ab-season-body">
                <p>{season.body}</p>
                <p className="ab-advice">
                  <span className="ds-label-caps ab-advice-label">What to carry</span>
                  {season.advice}
                </p>
              </div>
            </section>
          ))}
        </div>
        <div className="ab-contact">
          <p className="ds-text ds-muted">A question about the city or a correction to these words is always welcome.</p>
          <button className="ds-btn" data-goto="contact" onClick={goTo("/contact")}>
            Contact
          </button>
        </div>
      </div>
    </div>
  );
}
