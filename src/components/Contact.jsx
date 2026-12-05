import { useState } from "react";
import { contact } from "../data/portfolioData.js";
import { isPlaceholder } from "./utils.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";
import CVButton from "./CVButton.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (contact.formEndpoint) {
      try {
        const r = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        setStatus(r.ok ? "Thank you – your message was sent." : "Sorry, something went wrong. Please email me directly.");
        if (r.ok) setForm({ name: "", email: "", subject: "", message: "" });
      } catch {
        setStatus("Network error. Please email me directly.");
      }
      return;
    }
    // Default: opens the visitor's email app with the message pre-filled
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the message ready to send.");
  };

  const rows = [
    ["Mail", "Email", contact.email, `mailto:${contact.email}`],
    ["Phone", "Phone", contact.phone, `tel:${contact.phone}`],
    ["Linkedin", "LinkedIn", contact.linkedin, contact.linkedin],
    ["Github", "GitHub", contact.github, contact.github],
    ["MapPin", "Location", contact.location, null],
  ].filter(([, , v]) => !isPlaceholder(v));

  return (
    <Section id="contact" alt title="Let’s Connect" subtitle="I am always interested in connecting with professionals, exploring learning opportunities, and exchanging ideas in Finance, Business Analytics, and Management.">
      <div className="contact-grid">
        <div className="card">
          <ul className="contact-list">
            {rows.map(([icon, label, value, href]) => (
              <li key={label}>
                <Icon name={icon} />
                <div><small>{label}</small>
                  {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{value.replace("https://", "")}</a> : <span>{value}</span>}
                </div>
              </li>
            ))}
          </ul>
          <div className="btn-row">
            {!isPlaceholder(contact.linkedin) && <a className="btn btn-primary btn-sm" href={contact.linkedin} target="_blank" rel="noreferrer"><Icon name="Linkedin" size={15} /> LinkedIn</a>}
            {!isPlaceholder(contact.github) && <a className="btn btn-primary btn-sm" href={contact.github} target="_blank" rel="noreferrer"><Icon name="Github" size={15} /> GitHub</a>}
            <a className="btn btn-primary btn-sm" href={`mailto:${contact.email}`}><Icon name="Mail" size={15} /> Email</a>
            <CVButton className="btn btn-outline btn-sm" />
          </div>
        </div>
        <form className="card form" onSubmit={submit}>
          <label>Name<input required value={form.name} onChange={set("name")} /></label>
          <label>Email<input required type="email" value={form.email} onChange={set("email")} /></label>
          <label>Subject<input required value={form.subject} onChange={set("subject")} /></label>
          <label>Message<textarea required rows={5} value={form.message} onChange={set("message")} /></label>
          <button className="btn btn-primary" type="submit"><Icon name="Send" size={16} /> Submit</button>
          {status && <p className="muted small" role="status">{status}</p>}
        </form>
      </div>
    </Section>
  );
}
