export default function ProjectCards({ items }) {
  return (
    <div className="cards">
      {items.map((p) => (
        <article className="card" key={p.t}>
          <div className="ico">{p.i}</div>
          <h3>{p.t}</h3>
          <div className="d" style={{ fontSize: 13 }}>{p.d}</div>
          <p>{p.p}</p>
        </article>
      ))}
    </div>
  );
}
