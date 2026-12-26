import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { profileData } from "../../data/portfolioData";
import { useDialogController } from "../../hooks/useDialog";

export default function HireModal({ isOpen, onClose, onCopyEmail }) {
  const dialogRef = useRef(null);
  const [selectedTopic, setSelectedTopic] = useState("Internship");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ text: "", isError: false });

  useDialogController(dialogRef, isOpen, onClose);

  const openMailtoFallback = (cleanName, cleanEmail, cleanMsg, reasonText) => {
    setStatus({ text: reasonText, isError: false });
    const subject = encodeURIComponent(`${selectedTopic} inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Hi Danish,\n\nTopic: ${selectedTopic}\n\n${cleanMsg}\n\nBest,\n${cleanName} (${cleanEmail})`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanEmail || !cleanMsg) {
      setStatus({ text: "Please fill in all fields.", isError: true });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus({ text: "Please enter a valid email address.", isError: true });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      openMailtoFallback(cleanName, cleanEmail, cleanMsg, "Opening your email client…");
      return;
    }

    setSending(true);
    setStatus({ text: "Sending your message…", isError: false });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: cleanName,
          from_email: cleanEmail,
          subject: `${selectedTopic} inquiry from ${cleanName}`,
          message: cleanMsg,
        },
        publicKey
      );
      setName("");
      setEmail("");
      setMessage("");
      setStatus({ text: "Message sent! I'll get back to you soon.", isError: false });
    } catch {
      openMailtoFallback(
        cleanName,
        cleanEmail,
        cleanMsg,
        "Couldn't send directly — opening your email client instead…"
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="msgDialog"
      className="modal hire-dialog"
      closedby="any"
      aria-labelledby="msgDlgTitle"
    >
      <div className="hire-shell">
        <div className="hire-bar">
          <div className="win-dots" aria-hidden="true">
            <span className="win-dot r" />
            <span className="win-dot y" />
            <span className="win-dot g" />
          </div>
          <span className="win-url">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span>danishdev.in &middot; hire</span>
          </span>
          <form method="dialog" style={{ justifySelf: "end" }}>
            <button type="submit" className="dlg-close" aria-label="Close hire dialog">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </form>
        </div>

        <form className="hire-content" onSubmit={handleSubmit} noValidate>
          <div className="hire-intro">
            <div className="hire-avatar">
              <img src={profileData.avatar} alt={`${profileData.name} (${profileData.alternateName})`} />
            </div>
            <div>
              <h1 id="msgDlgTitle">
                Let&rsquo;s build something <span className="ital">great.</span>
              </h1>
              <p>
                {profileData.alternateName} (Danish) &middot; Replies fast &middot; {profileData.shortLocation}
              </p>
            </div>
          </div>

          <div className="hire-topics" role="group" aria-label="Inquiry type">
            {profileData.inquiryTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                className="hire-topic"
                aria-pressed={selectedTopic === topic.id}
                onClick={() => setSelectedTopic(topic.id)}
              >
                {topic.label}
              </button>
            ))}
          </div>

          <div className="hire-form-fields">
            <div className="hire-row">
              <div className="field">
                <label htmlFor="senderName">Name</label>
                <input
                  id="senderName"
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoFocus
                />
              </div>
              <div className="field">
                <label htmlFor="senderEmail">Email</label>
                <input
                  id="senderEmail"
                  type="email"
                  autoComplete="email"
                  placeholder="aarav@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="senderMessage">Project or role details</label>
              <textarea
                id="senderMessage"
                placeholder="Share a quick note about what you're building or the role..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
          </div>

          <p
            role="status"
            aria-live="polite"
            style={{
              fontSize: "0.8rem",
              color: status.isError ? "#B91C1C" : "#1E6B45",
              minHeight: "1.1em",
              margin: "-0.35rem 0",
            }}
          >
            {status.text}
          </p>

          <div className="hire-submit-row">
            <button type="submit" className="btn btn-amber" disabled={sending}>
              <span>{sending ? "Sending…" : "Send message"}</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </button>
          </div>

          <div className="hire-quick">
            <button type="button" className="hire-copy-link" onClick={onCopyEmail}>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>{profileData.email}</span>
            </button>
            <a href={profileData.phoneHref}>{profileData.phone}</a>
          </div>
        </form>
      </div>
    </dialog>
  );
}
