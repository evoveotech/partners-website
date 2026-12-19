import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const JOBS = [
  { title: 'Senior React Developer', team: 'Engineering', location: 'Remote / Surat', type: 'Full-time', desc: 'Build scalable web applications with React and modern JavaScript.' },
  { title: 'AI/ML Engineer', team: 'Engineering', location: 'Remote', type: 'Full-time', desc: 'Develop machine learning models and AI solutions for enterprise clients.' },
  { title: 'UI/UX Designer', team: 'Design', location: 'Hybrid, Surat', type: 'Full-time', desc: 'Design beautiful and intuitive interfaces for web and mobile apps.' },
  { title: 'DevOps Engineer', team: 'Platform', location: 'Remote', type: 'Full-time', desc: 'Manage cloud infrastructure and ensure system reliability at scale.' },
  { title: 'Product Manager', team: 'Product', location: 'Surat', type: 'Full-time', desc: 'Lead product strategy and roadmap for our flagship products.' },
  { title: 'QA Automation Engineer', team: 'Quality', location: 'Remote', type: 'Contract', desc: 'Build and maintain automated testing frameworks and pipelines.' },
];

const PERKS = [
  ['Competitive salary', 'Top-tier compensation'],
  ['Health insurance', 'Full coverage for you & family'],
  ['Learning budget', '$2k/year for growth'],
  ['Remote work', 'Work from anywhere'],
  ['Stock options', 'Own your performance'],
  ['Team events', 'Regular celebrations'],
];

const CareersPage = () => (
  <>
    <Helmet>
      <title>Careers — Partners</title>
      <meta name="description" content="Join Partners — we're hiring engineers, designers and product people in Surat and remote." />
      <link rel="canonical" href="https://partners.com/careers" />
    </Helmet>

    <section className="page-hero">
      <div className="shell">
        <span className="eyebrow">Careers</span>
        <h1 className="h1" style={{ marginTop: 20 }}>
          Do the best work<br />of your <span className="accent">career.</span>
        </h1>
        <p className="lede">
          Small team, real ownership, no bureaucracy. We hire senior people who
          want to ship things that matter — and we treat them like adults.
        </p>
      </div>
    </section>

    {/* openings */}
    <section className="sec">
      <div className="shell">
        <span className="eyebrow" style={{ marginBottom: 40, display: 'inline-flex' }}>Open roles — {JOBS.length}</span>
        <div style={{ borderTop: '1px solid var(--line)' }}>
          {JOBS.map((job, i) => (
            <Link
              key={job.title}
              to={`/contact?role=${encodeURIComponent(job.title)}`}
              className="list-row"
              style={{ gridTemplateColumns: '48px 1.4fr 1fr auto', alignItems: 'center' }}
            >
              <span className="row-index">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 6px' }}>{job.title}</h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem' }}>{job.desc}</p>
              </div>
              <div className="mono" style={{ fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                {job.team} · {job.location} · {job.type}
              </div>
              <span className="arrow">↗</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* perks */}
    <section className="sec" style={{ background: 'var(--surface)' }}>
      <div className="shell">
        <span className="eyebrow">Benefits</span>
        <h2 className="h2" style={{ marginTop: 16, marginBottom: 40 }}>What you get</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 1,
            background: 'var(--line)',
            border: '1px solid var(--line)',
          }}
        >
          {PERKS.map(([title, desc], i) => (
            <div key={title} style={{ background: 'var(--bg)', padding: '28px 24px' }}>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>{String(i + 1).padStart(2, '0')}</span>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '14px 0 6px' }}>{title}</h3>
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.85rem' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 0', borderTop: '1px solid var(--line)', textAlign: 'center' }}>
      <div className="shell">
        <h2 className="h2">Don&apos;t see your role?</h2>
        <p className="lede" style={{ margin: '16px auto 32px' }}>
          We&apos;re always interested in exceptional people. Send us your portfolio.
        </p>
        <Link to="/contact" className="btn btn-accent">Get in touch ↗</Link>
      </div>
    </section>
  </>
);

export default CareersPage;
