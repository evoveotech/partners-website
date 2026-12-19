import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const VALUES = [
  { num: '01', title: 'Ship over slide-deck', desc: 'Working software beats beautiful decks. Every sprint ends with something you can click.' },
  { num: '02', title: 'Senior only', desc: 'No hand-offs to juniors. The people you meet are the people who build.' },
  { num: '03', title: 'Honest estimates', desc: 'We say what things cost and how long they take — then we hit those numbers.' },
  { num: '04', title: 'Own the outcome', desc: 'We measure ourselves by your launch, not our hours. Post-launch support is part of the deal.' },
];

const MILESTONES = [
  { year: '2019', text: 'Founded in Surat as a two-person web shop.' },
  { year: '2021', text: 'First international clients; mobile practice launched.' },
  { year: '2023', text: '50+ projects shipped; AI/ML capability added.' },
  { year: '2025', text: '85+ launches across 6 countries and counting.' },
];

const AboutUsPage = () => (
  <>
    <Helmet>
      <title>About — Partners</title>
      <meta name="description" content="Partners is a product engineering practice in Surat, India — building web, mobile and AI products for clients worldwide since 2019." />
      <link rel="canonical" href="https://partners.com/about" />
    </Helmet>

    <section className="page-hero">
      <div className="shell">
        <span className="eyebrow">About</span>
        <h1 className="display" style={{ marginTop: 24, maxWidth: 1000 }}>
          A small studio with<br /><span className="accent">serious output.</span>
        </h1>
        <p className="lede" style={{ marginTop: 32 }}>
          Partners is a product engineering practice based in Surat, India. Since 2019
          we&apos;ve helped startups and established brands ship web platforms, mobile
          apps and AI-powered systems — 85 launches and counting.
        </p>
      </div>
    </section>

    {/* values */}
    <section className="sec">
      <div className="shell">
        <span className="eyebrow">How we operate</span>
        <h2 className="h2" style={{ marginTop: 16, marginBottom: 48 }}>Four rules we don&apos;t break</h2>
        <div style={{ borderTop: '1px solid var(--line)' }}>
          {VALUES.map((v) => (
            <div key={v.num} className="list-row" style={{ gridTemplateColumns: '64px 1fr 2fr', alignItems: 'baseline' }}>
              <span className="row-index">{v.num}</span>
              <h3 style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.7rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
                {v.title}
              </h3>
              <p style={{ color: 'var(--muted)', lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* timeline */}
    <section className="sec" style={{ background: 'var(--surface)' }}>
      <div className="shell" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
        <div>
          <span className="eyebrow">Timeline</span>
          <h2 className="h2" style={{ marginTop: 16 }}>The road so far</h2>
        </div>
        <div>
          {MILESTONES.map((m) => (
            <div key={m.year} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 24, padding: '18px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="mono accent" style={{ fontWeight: 700 }}>{m.year}</span>
              <p style={{ margin: 0, color: 'var(--muted)' }}>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 0', borderTop: '1px solid var(--line)', textAlign: 'center' }}>
      <div className="shell">
        <h2 className="h2">Want to work with us?</h2>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 32, flexWrap: 'wrap' }}>
          <Link to="/contact" className="btn btn-accent">Start a project ↗</Link>
          <Link to="/careers" className="btn">Join the team</Link>
        </div>
      </div>
    </section>
  </>
);

export default AboutUsPage;
