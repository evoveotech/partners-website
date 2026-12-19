const Marquee = ({ items }) => {
  const row = items.map((item, i) => (
    <span key={i} className="mono" style={{ fontSize: '0.75rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: 48 }}>
      {item}
      <span style={{ color: 'var(--accent)' }}>✦</span>
    </span>
  ));

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
};

export default Marquee;
