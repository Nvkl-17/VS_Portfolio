import Panel from "../components/Panel.jsx";
import Chips from "../components/Chips.jsx";
import AboutText from "../components/AboutText.jsx";
import CertList from "../components/CertList.jsx";
import { CERT } from "../data.js";

export default function About() {
  return (
    <>
      <Panel title="About Me" icon="👤"><AboutText /></Panel>
      <div className="grid2">
        <Panel title="Education" icon="🎓">
          <h3>B.Tech, Artificial Intelligence & Data Science</h3>
          <div className="d">MEPCO Schlenk Engineering College, Sivakasi · 2021–2025</div>
          <p style={{ marginBottom: 0 }}>CGPA: 7.85</p>
          <div className="sub">Positions of responsibility</div>
          <Chips items={["NCC Cadet (C-Certified)", "Google Club Member (21–25)", "NSS Volunteer (21–25)"]} />
        </Panel>
        <Panel title="Certifications" icon="✔" to="/certificates">
          <CertList items={CERT.slice(0, 6)} />
        </Panel>
      </div>
    </>
  );
}
