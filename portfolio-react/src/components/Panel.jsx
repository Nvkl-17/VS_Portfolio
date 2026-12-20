import { Link } from "react-router-dom";

// Window-style panel with a lime title tab, as in the design reference
export default function Panel({ title, icon, to, children }) {
  return (
    <section className="panel">
      <div className="ptop">
        <h2 className="tab"><span>{icon}</span>{title}</h2>
        {to && <Link className="va" to={to}>View All →</Link>}
      </div>
      <div className="pbody">{children}</div>
    </section>
  );
}
