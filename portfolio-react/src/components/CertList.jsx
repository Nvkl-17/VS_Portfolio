export default function CertList({ items, columns = false }) {
  return (
    <div style={columns ? { columnWidth: 320, columnGap: 32 } : undefined}>
      {items.map((c) => (
        <div key={c.t} style={{ marginBottom: 12, breakInside: "avoid" }}>
          <b>{c.t}</b>
          <div className="d" style={{ fontSize: 14 }}>
            {c.o} · {c.d}
            {c.href && <> · <a className="lk" href={c.href} target="_blank" rel="noopener noreferrer">View credential →</a></>}
          </div>
        </div>
      ))}
    </div>
  );
}
