import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

/* Shared layout for service detail pages (web dev, mobile dev, …) */
const ServiceDetail = ({ eyebrow, title, accentWord, lede, meta, offerings, stack, outcomes, canonical }) => {
  return (
    <>
      <Helmet>
        <title>{`${title} — Partners`}</title>
        <meta name="description" content={lede} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="h1" style={{ marginTop: 20 }}>
            {title} <span className="accent">{accentWord}</span>
          </h1>
          <p className="lede">{lede}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 32px', marginTop: 36 }}>
            {meta.map((m) => (
              <span key={m} className="mono" style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                <span className="accent">✦</span> {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* offerings */}
      <section className="sec">
        <div className="shell">
          <span className="eyebrow">What you get</span>
          <div
            style={{
              marginTop: 40,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 1,
              background: 'var(--line)',
              border: '1px solid var(--line)',
            }}
          >
            {offerings.map((o, i) => (
              <div key={o.title} style={{ background: 'var(--bg)', padding: '32px 28px' }}>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '-0.01em', margin: '16px 0 10px' }}>
                  {o.title}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.65, margin: 0 }}>
                  {o.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* stack */}
      <section className="sec" style={{ background: 'var(--surface)' }}>
        <div className="shell">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 48, alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Stack</span>
              <h2 className="h2" style={{ marginTop: 16 }}>Tools we reach for</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 28 }}>
                {stack.map((s) => <span key={s} className="chip chip-accent">{s}</span>)}
              </div>
            </div>
            <div>
              <span className="eyebrow">Outcomes</span>
              <ul style={{ marginTop: 24, padding: 0, listStyle: 'none' }}>
                {outcomes.map((o) => (
                  <li
                    key={o}
                    style={{
                      padding: '14px 0',
                      borderBottom: '1px solid var(--line)',
                      display: 'flex',
                      gap: 12,
                      alignItems: 'baseline',
                    }}
                  >
                    <span className="accent mono">→</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* mini CTA */}
      <section style={{ padding: '80px 0', borderTop: '1px solid var(--line)', textAlign: 'center' }}>
        <div className="shell">
          <h2 className="h2">Ready to build?</h2>
          <p className="lede" style={{ margin: '16px auto 32px' }}>
            Tell us what you&apos;re making. We&apos;ll reply within one business day.
          </p>
          <Link to="/contact" className="btn btn-accent">Start the conversation ↗</Link>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
