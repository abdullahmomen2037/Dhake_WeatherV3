import { useState, type FormEvent } from "react";
import { site } from "../../content/weather";
import "./ContactScreen.css";

type FormError = "missing" | "email" | null;

const MISSING_MESSAGE = "Add your name, your email and a message before sending.";
const EMAIL_MESSAGE = "That email doesn't look right. Check it and try again.";
const SENT_MESSAGE = "Your mail app should be open. Send the message from there.";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<FormError>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("missing");
      setSent(false);
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError("email");
      setSent(false);
      return;
    }

    setError(null);
    const subject = `Message from ${trimmedName}`;
    const body = `${trimmedMessage}\n\nFrom: ${trimmedName} (${trimmedEmail})`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  };

  return (
    <div className="studio-screen-contact">
      <div className="ds-page ct-head">
        <span className="ds-label-caps">Contact</span>
        <h1 className="ds-h1 ct-title">Write to the editors</h1>
        <p className="ct-opening">
          A correction to the weather words, or a question about the city? Fill the three fields and your own
          mail app will open with the message ready to send. Nothing is stored on this site.
        </p>
        <div className="ct-rule" aria-hidden="true" />
      </div>
      <div className="ds-page">
        <div className="ct-grid">
          <form className="ds-form ct-form" onSubmit={handleSubmit} noValidate>
            <div className="ds-field">
              <label className="ds-label" htmlFor="ct-name">
                Your name
              </label>
              <input
                id="ct-name"
                className="ds-input"
                type="text"
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
            <div className="ds-field">
              <label className="ds-label" htmlFor="ct-email">
                Your email
              </label>
              <input
                id="ct-email"
                className="ds-input"
                type="text"
                inputMode="email"
                maxLength={200}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="ds-field">
              <label className="ds-label" htmlFor="ct-message">
                Your message
              </label>
              <textarea
                id="ct-message"
                className="ds-textarea"
                maxLength={2000}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </div>

            {error === "missing" || error === "email" ? (
              <p className="ds-error ct-error" role="alert">
                {error === "missing" ? MISSING_MESSAGE : EMAIL_MESSAGE}
              </p>
            ) : null}
            {sent ? (
              <p className="ds-notice ds-notice-success ct-sent" role="status">
                {SENT_MESSAGE}
              </p>
            ) : null}

            <div className="ds-form-actions">
              <button type="submit" className="ds-btn">
                Send message
              </button>
            </div>
          </form>
          <aside className="ct-aside">
            <div className="ct-aside-rule" aria-hidden="true" />
            <h2 className="ds-h3">The address</h2>
            <p className="ds-text ds-muted">Messages go to the editors at this address.</p>
            <a className="ct-mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}
