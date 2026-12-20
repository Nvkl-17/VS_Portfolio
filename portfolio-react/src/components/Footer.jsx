import { EMAIL, NAME, LINKS } from "../data.js";

export default function Footer() {
  return (
    <footer className="foot">
      <span>
        <b>Let’s connect!</b> &nbsp;<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        {Object.entries(LINKS).filter(([, u]) => u).map(([k, u]) => (
          <span key={k}> · <a href={u} target="_blank" rel="noopener noreferrer">{k}</a></span>
        ))}
      </span>
    
    </footer>
  );
}
