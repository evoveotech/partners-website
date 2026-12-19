const SectionHeader = ({ eyebrow, title, link, linkText }) => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 24,
      marginBottom: 56,
    }}
  >
    <div>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="h2" style={{ marginTop: 16 }}>{title}</h2>
    </div>
    {link && (
      <a href={link} className="underline-link mono" style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        {linkText || 'View all ↗'}
      </a>
    )}
  </div>
);

export default SectionHeader;
