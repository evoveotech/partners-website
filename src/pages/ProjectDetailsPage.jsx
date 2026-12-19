import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { getPortfolioProjectById, portfolioProjects } from '@/data/portfolioProjects';

const ProjectDetailsPage = () => {
  const { projectId } = useParams();
  const project = getPortfolioProjectById(projectId);

  if (!project) {
    return (
      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">404</span>
          <h1 className="h1" style={{ marginTop: 20 }}>Project not found.</h1>
          <p className="lede">The project you&apos;re looking for doesn&apos;t exist.</p>
          <Link to="/portfolio" className="btn" style={{ marginTop: 32 }}>← Back to work</Link>
        </div>
      </section>
    );
  }

  const others = portfolioProjects.filter((p) => String(p.id) !== String(project.id)).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{`${project.title} — Partners`}</title>
        <meta name="description" content={project.description} />
      </Helmet>

      <section className="page-hero">
        <div className="shell">
          <Link to="/portfolio" className="mono underline-link" style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            ← All work
          </Link>
          <div style={{ marginTop: 32 }}>
            <span className="eyebrow">{project.category}</span>
            <h1 className="h1" style={{ marginTop: 20, maxWidth: 800 }}>{project.title}</h1>
          </div>

          {/* meta row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 1,
              marginTop: 48,
              background: 'var(--line)',
              border: '1px solid var(--line)',
            }}
          >
            {[
              ['Client', project.client],
              ['Sector', project.category],
              ['Stack', project.technologies.join(', ')],
            ].map(([k, v]) => (
              <div key={k} style={{ background: 'var(--bg)', padding: '20px 24px' }}>
                <div className="mono" style={{ fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>{k}</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: 8 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* hero image */}
      <section style={{ padding: '56px 0 0' }}>
        <div className="shell">
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', aspectRatio: '16/8', objectFit: 'cover', border: '1px solid var(--line)' }}
          />
        </div>
      </section>

      {/* overview */}
      <section className="sec" style={{ borderTop: 'none' }}>
        <div className="shell" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
          <div>
            <span className="eyebrow">Overview</span>
          </div>
          <div>
            <p style={{ fontSize: '1.15rem', lineHeight: 1.7, margin: 0 }}>
              {project.details?.detailedDescription || project.description}
            </p>
          </div>
        </div>
      </section>

      {/* screenshots */}
      {project.details?.screenshots?.length > 0 && (
        <section style={{ paddingBottom: 96 }}>
          <div className="shell">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 1,
                background: 'var(--line)',
                border: '1px solid var(--line)',
              }}
            >
              {project.details.screenshots.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${project.title} screenshot ${i + 1}`}
                  loading="lazy"
                  style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', display: 'block' }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* more work */}
      <section className="sec" style={{ background: 'var(--surface)' }}>
        <div className="shell">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 40 }}>
            <h2 className="h2">More work</h2>
            <Link to="/portfolio" className="mono underline-link" style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              View all ↗
            </Link>
          </div>
          <div style={{ borderTop: '1px solid var(--line)' }}>
            {others.map((p) => (
              <Link key={p.id} to={`/portfolio/${p.id}`} className="list-row" style={{ display: 'grid' }}>
                <span className="row-index">{String(p.id).padStart(2, '0')}</span>
                <span style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em' }}>{p.title}</span>
                <span className="arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectDetailsPage;
