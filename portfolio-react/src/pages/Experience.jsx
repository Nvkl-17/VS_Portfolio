import Panel from "../components/Panel.jsx";
import Timeline from "../components/Timeline.jsx";
import { EXP, OTHER } from "../data.js";

export default function Experience() {
  return (
    <>
      <Panel title="Experience" icon="💼"><Timeline items={EXP} /></Panel>
      <Panel title="Hackathons & More" icon="🏆"><Timeline items={OTHER} /></Panel>
    </>
  );
}
