import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { portfolioProjects } from '@/data/portfolioProjects';

const CATEGORIES = ['All', 'Web Development', 'Mobile Apps', 'Cloud Solutions'];

const PortfolioPage = () => {
  const [filter, setFilter] = useState('All');
  const projects = filter === 'All'
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === filter);

  return (
    <>
      <Helmet>
        <title>Work — Partners</title>
        <meta name="description" content="Selected projects from Partners — web platforms, mobile apps, cloud solutions and more." />
        <link rel="canonical" href="https://partners.com/portfolio" />
      </Helmet>

      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">Work</span>
          <h1 className="h1" style={{ marginTop: 20 }}>
            Selected <span className="accent">projects.</span>
          </h1>
          <p className="lede">
            A cross-section of what we ship — {portfolioProjects.length} engagements
            across web, mobile and cloud. Open any project for the full story.
          </p>

          {/* filter row */}
          <div style={{ display: 'flex', gap: 0, marginTop: 40, border: '1px solid var(--line)', width: 'fit-content', flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="mono"
                style={{
                  padding: '12px 20px',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  border: 'none',
                  borderRight: '1px solid var(--line)',
                  background: filter === cat ? 'var(--ink)' : 'transparent',
                  color: filter === cat ? 'var(--bg)' : 'var(--muted)',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease, color 0.2s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 0 96px' }}>
        <div className="shell">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 1,
              background: 'var(--line)',
              border: '1px solid var(--line)',
            }}
          >
            {projects.map((p) => (
              <Link
                key={p.id}
                to={`/portfolio/${p.id}`}
                style={{ background: 'var(--bg)', display: 'block' }}
              >
                <div style={{ overflow: 'hidden', aspectRatio: '16/10', borderBottom: '1px solid var(--line)', position: 'relative' }}>
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.25)', transition: 'transform 0.5s ease' }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                </div>
                <div style={{ padding: '22px 24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span className="mono" style={{ fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                      {p.category}
                    </span>
                    <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>
                      {String(p.id).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', margin: '10px 0 8px' }}>
                    {p.title}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.6, margin: '0 0 14px' }}>
                    {p.description}
                  </p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {p.technologies.slice(0, 3).map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {projects.length === 0 && (
            <p className="mono" style={{ color: 'var(--muted)', padding: '48px 0', textAlign: 'center' }}>
              No projects in this category yet.
            </p>
          )}
        </div>
      </section>
    </>
  );
};

export default PortfolioPage;
