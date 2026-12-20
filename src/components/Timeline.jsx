export default function Timeline({ items }) {
  return (
    <div className="tl">
      {items.map((e) => (
        <div className="it" key={e.t}>
          <div className="r"><h3>{e.t}</h3><span className="d">{e.d}</span></div>
          <div className="d">{e.r}</div>
          <ul>{e.p.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
