import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import SectionHeader from '@/components/SectionHeader';
import Marquee from '@/components/Marquee';
import { OrganizationSchema, WebPageSchema } from '@/components/StructuredData';
import { portfolioProjects } from '@/data/portfolioProjects';

const SERVICES = [
  {
    num: '01',
    title: 'Web Development',
    desc: 'Scalable, high-performance web applications — from marketing sites to complex platforms.',
    tags: ['React', 'Next.js', 'Node.js', 'CMS'],
    path: '/web-development',
  },
  {
    num: '02',
    title: 'Mobile Apps',
    desc: 'Native and cross-platform apps for iOS and Android that people actually keep installed.',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
    path: '/mobile-development',
  },
  {
    num: '03',
    title: 'Shopify / WordPress',
    desc: 'E-commerce and content websites with custom themes, plugins and conversion-focused builds.',
    tags: ['Shopify', 'WordPress', 'WooCommerce'],
    path: '/services',
  },
  {
    num: '04',
    title: 'AI / ML Integration',
    desc: 'Machine learning, NLP and predictive analytics wired into real product workflows.',
    tags: ['LLMs', 'Vision', 'Forecasting'],
    path: '/services',
  },
  {
    num: '05',
    title: 'UI/UX Design',
    desc: 'Human-centered design systems — research, wireframes, prototypes, and polish.',
    tags: ['Research', 'Prototyping', 'Design Systems'],
    path: '/services',
  },
  {
    num: '06',
    title: 'Consulting',
    desc: 'Technical strategy, architecture review and transformation roadmaps for growing teams.',
    tags: ['Strategy', 'Audits', 'Roadmaps'],
    path: '/services',
  },
];

const PROCESS = [
  { num: '01', title: 'Discovery', desc: 'Deep-dive into goals, users and constraints before a single line of code.' },
  { num: '02', title: 'Design', desc: 'Wireframes and prototypes aligned to your brand and validated with real users.' },
  { num: '03', title: 'Development', desc: 'Agile builds in weekly sprints with working software from week one.' },
  { num: '04', title: 'Testing', desc: 'Rigorous QA — functional, security and performance — before every release.' },
  { num: '05', title: 'Deployment', desc: 'Managed launches plus ongoing support, monitoring and iteration.' },
];

const STATS = [
  { value: '85+', label: 'Projects delivered' },
  { value: '40+', label: 'Happy clients' },
  { value: '98%', label: 'Client retention' },
  { value: '24/7', label: 'Expert support' },
];

const TESTIMONIALS = [
  {
    quote: 'Partners transformed our digital infrastructure. Their attention to detail and commitment to excellence is remarkable.',
    name: 'Sarah Johnson',
    role: 'CTO, TechCorp Global',
  },
  {
    quote: 'They delivered our mobile app ahead of schedule with exceptional quality and support.',
    name: 'Michael Chen',
    role: 'Founder, StartupHub',
  },
  {
    quote: 'They built a scalable platform that handles millions of users seamlessly.',
    name: 'Emily Rodriguez',
    role: 'VP Engineering, DataFlow Inc',
  },
  {
    quote: 'Their innovative approach helped us scale operations by 300% in six months.',
    name: 'David Kim',
    role: 'CEO, InnovateTech',
  },
];

function Hero() {
  return (
    <section style={{ paddingTop: 72, borderBottom: '1px solid var(--line)' }}>
      <div className="shell" style={{ paddingTop: 96, paddingBottom: 0 }}>
        <div className="rise">
          <span className="eyebrow">Software studio — Surat / Worldwide</span>
        </div>

        <h1 className="display rise rise-1" style={{ marginTop: 28, maxWidth: 900 }}>
          We build software<br />
          that <span className="accent">ships.</span>
        </h1>

        <div
          className="rise rise-2"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 32,
            marginTop: 40,
            alignItems: 'end',
          }}
        >
          <p className="lede">
            Partners is a product engineering practice. We design and develop
            web platforms, mobile apps and AI-powered systems for startups and
            established brands — from first sketch to production.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-accent">Start a project ↗</Link>
            <Link to="/portfolio" className="btn">See the work</Link>
          </div>
        </div>

        {/* meta strip */}
        <div
          className="rise rise-3"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px 40px',
            marginTop: 72,
            paddingTop: 20,
            paddingBottom: 28,
            borderTop: '1px solid var(--line)',
          }}
        >
          {STATS.map((s) => (
            <span key={s.label} className="mono" style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              <span className="accent" style={{ fontWeight: 700 }}>{s.value}</span>{' '}{s.label}
            </span>
          ))}
        </div>
      </div>
      <Marquee
        items={['Web development', 'Mobile apps', 'AI / ML', 'Shopify + WordPress', 'UI/UX design', 'Cloud infrastructure', 'Consulting', 'Digital products']}
      />
    </section>
  );
}

function ServicesIndex() {
  const [open, setOpen] = useState(0);

  return (
    <section className="sec" id="services">
      <div className="shell">
        <SectionHeader
          eyebrow="What we do"
          title="Capabilities"
          link="/services"
          linkText="All services ↗"
        />
        <div>
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            return (
              <div key={s.num} style={{ borderTop: '1px solid var(--line)' }}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  style={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: '64px 1fr auto',
                    gap: 24,
                    alignItems: 'center',
                    padding: '26px 0',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: 'var(--ink)',
                  }}
                >
                  <span className="row-index">{s.num}</span>
                  <span style={{ fontSize: 'clamp(1.3rem, 2.6vw, 2rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
                    {s.title}
                  </span>
                  <span className="mono" style={{ fontSize: '1.2rem', color: 'var(--accent)' }}>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div
                    className="rise"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '64px 1fr auto',
                      gap: 24,
                      paddingBottom: 28,
                    }}
                  >
                    <span />
                    <div>
                      <p style={{ color: 'var(--muted)', lineHeight: 1.7, maxWidth: '52ch', margin: '0 0 16px' }}>{s.desc}</p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {s.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                      </div>
                    </div>
                    <Link to={s.path} className="arrow" style={{ alignSelf: 'end' }}>↗</Link>
                  </div>
                )}
              </div>
            );
          })}
          <div style={{ borderTop: '1px solid var(--line)' }} />
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="sec" id="process" style={{ background: 'var(--surface)' }}>
      <div className="shell">
        <SectionHeader
          eyebrow="How we work"
          title="A process built for momentum"
        />
        <div className="process-list">
          {PROCESS.map((step) => (
            <div key={step.num} className="process-row">
              <span className="row-index">{step.num}</span>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.desc}</p>
            </div>
          ))}
          <Link to="/contact" className="process-row process-cta">
            <span className="row-index">→</span>
            <h3 className="process-title">Your project</h3>
            <p className="process-desc">Have a roadmap in mind? Tell us where you're headed.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}

function WorkPreview() {
  const featured = portfolioProjects.slice(0, 3);

  return (
    <section className="sec" id="work">
      <div className="shell">
        <SectionHeader
          eyebrow="Selected work"
          title="Recent launches"
          link="/portfolio"
          linkText="Full portfolio ↗"
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 1,
            background: 'var(--line)',
            border: '1px solid var(--line)',
          }}
        >
          {featured.map((p) => (
            <Link
              key={p.id}
              to={`/portfolio/${p.id}`}
              style={{ background: 'var(--bg)', display: 'block' }}
            >
              <div style={{ overflow: 'hidden', aspectRatio: '16/10', borderBottom: '1px solid var(--line)' }}>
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
                <span className="mono" style={{ fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                  {p.category}
                </span>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em', margin: '10px 0 6px' }}>
                  {p.title}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.88rem', margin: 0 }}>{p.client}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  return (
    <section style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', background: 'var(--ink)', color: 'var(--bg)' }}>
      <div
        className="shell"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        }}
      >
        {STATS.map((s) => (
          <div key={s.label} style={{ padding: '48px 24px', borderLeft: '1px solid rgba(128,128,128,0.25)' }}>
            <div className="accent" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>
              {s.value}
            </div>
            <div className="mono" style={{ fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 12, color: 'inherit', opacity: 0.6 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="sec" id="testimonials">
      <div className="shell">
        <SectionHeader
          eyebrow="Words from clients"
          title="What partners say"
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 1,
            background: 'var(--line)',
            border: '1px solid var(--line)',
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              style={{
                margin: 0,
                padding: '40px 32px',
                background: i === 0 ? 'var(--accent)' : 'var(--bg)',
                color: i === 0 ? 'var(--on-accent)' : 'var(--ink)',
                display: 'flex',
                flexDirection: 'column',
                gap: 32,
              }}
            >
              <span className="mono" style={{ fontSize: '2.4rem', lineHeight: 1, opacity: 0.5 }}>&ldquo;</span>
              <blockquote style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.6, letterSpacing: '-0.01em' }}>
                {t.quote}
              </blockquote>
              <figcaption style={{ marginTop: 'auto' }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t.name}</div>
                <div className="mono" style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.65, marginTop: 4 }}>
                  {t.role}
                </div>
              </figcaption>
            </figure>
          ))}
          <Link
            to="/contact"
            style={{
              padding: '40px 32px',
              background: 'var(--surface)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 32,
              gridColumn: 'span 2',
            }}
            className="tcell"
          >
            <span className="mono" style={{ fontSize: '0.7rem', letterSpacing: '0.16em', color: 'var(--accent)' }}>
              98% CLIENT RETENTION
            </span>
            <span style={{ fontSize: '1.05rem', fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--ink)' }}>
              Your project could be the next story ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Partners — Software studio for web, mobile & AI products</title>
        <meta name="description" content="Partners designs and builds web platforms, mobile apps and AI-powered systems for startups and established brands. Based in Surat, shipping worldwide." />
        <link rel="canonical" href="https://partners.com/" />
        <meta property="og:title" content="Partners — Software studio for web, mobile & AI products" />
        <meta property="og:description" content="Partners designs and builds web platforms, mobile apps and AI-powered systems for startups and established brands." />
        <meta property="og:url" content="https://partners.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://partners.com/og-cover.png" />
      </Helmet>
      <OrganizationSchema />
      <WebPageSchema
        title="Partners — Software studio for web, mobile & AI products"
        description="Partners designs and builds web platforms, mobile apps and AI-powered systems for startups and established brands."
        url="https://partners.com/"
      />
      <Hero />
      <ServicesIndex />
      <Process />
      <WorkPreview />
      <StatsBand />
      <Testimonials />
    </>
  );
};

export default HomePage;
