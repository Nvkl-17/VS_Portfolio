import { useState } from "react";
import Panel from "../components/Panel.jsx";
import { EMAIL, PHONE, LINKS } from "../data.js";

export default function Contact() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from " + (name || "your portfolio"))}&body=${encodeURIComponent(msg)}`;

  return (
    <div className="grid2">
      <Panel title="Contact" icon="✉">
        <p style={{ marginTop: 0 }}>Open to software development and AI opportunities. Let’s talk.</p>
        <p><b>Email:</b> <a className="lk" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <p><b>Phone:</b> {PHONE}</p>
        <div className="btns">
          {Object.entries(LINKS).filter(([, u]) => u).map(([k, u]) => (
            <a className="btn" key={k} href={u} target="_blank" rel="noopener noreferrer">{k}</a>
          ))}
        </div>
      </Panel>
      <Panel title="Say Hello" icon=">_">
        <input className="in" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your name" />
        <textarea className="in" rows="5" placeholder="Your message" value={msg} onChange={(e) => setMsg(e.target.value)} aria-label="Your message" />
        <a className="btn dark" href={href}>Send via email →</a>
      </Panel>
    </div>
  );
}
