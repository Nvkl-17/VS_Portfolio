import Panel from "../components/Panel.jsx";
import Chips from "../components/Chips.jsx";
import { SK } from "../data.js";

export default function Skills() {
  return (
    <Panel title="Skills" icon="⚙">
      {Object.entries(SK).map(([group, items]) => (
        <div key={group}>
          <div className="sub">{group}</div>
          <Chips items={items} />
        </div>
      ))}
    </Panel>
  );
}
