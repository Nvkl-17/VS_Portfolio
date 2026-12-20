import Panel from "../components/Panel.jsx";
import ProjectCards from "../components/ProjectCards.jsx";
import { PROJ } from "../data.js";

export default function Projects() {
  return (
    <Panel title="Projects" icon="🖥"><ProjectCards items={PROJ} /></Panel>
  );
}
