import { Link } from "react-router-dom";
import Panel from "../components/Panel.jsx";
import Chips from "../components/Chips.jsx";
import Timeline from "../components/Timeline.jsx";
import ProjectCards from "../components/ProjectCards.jsx";
import AboutText from "../components/AboutText.jsx";
import { EXP, PROJ, PHOTO, NAME, RESUME } from "../data.js";
import { asset } from "../utils.js";

export default function Home() {
  return (
    <>
      <div className="box hero">
        <div className="photo">{PHOTO ? <img src={asset(PHOTO)} alt={NAME} /> : "VS"}</div>
        <div>
          <div className="hello">HELLO, I’M</div>
          <h1>{NAME}</h1>
          <span className="tag">Software Developer</span>
          <p>Automating workflows with Groovy and SQL, with a passion for AI, data and building impactful solutions.</p>
          <div className="btns">
            <Link className="btn dark" to="/projects">View my work →</Link>
            <Link className="btn" to="/contact">Contact me ✉</Link>
          </div>
        </div>
        <div className="glyph" aria-hidden="true">{"</>"}</div>
      </div>

      <div className="grid2">
        <Panel title="About Me" icon="👤" to="/about"><AboutText /></Panel>
        <Panel title="Skills" icon="⚙" to="/skills">
          <Chips items={["Java", "Groovy", "Python", "SQL", "Git & GitHub", "Bitbucket", "Agile", "TensorFlow"]} />
        </Panel>
      </div>

      <div className="grid2">
        <Panel title="Experience" icon="💼" to="/experience"><Timeline items={EXP} /></Panel>
        <Panel title="Projects" icon="🖥" to="/projects"><ProjectCards items={PROJ.slice(0, 2)} /></Panel>
      </div>
    </>
  );
}
