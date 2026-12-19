import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const SERVICES = [
  {
    num: '01',
    title: 'Web Development',
    path: '/web-development',
    desc: 'High-performance web applications, marketing sites and internal platforms built on modern frameworks. SEO-ready, accessible, and fast by default.',
    deliverables: ['Custom web applications', 'Progressive web apps', 'CMS & content platforms', 'E-commerce storefronts', 'API design & integrations'],
    stack: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    num: '02',
    title: 'Mobile App Development',
    path: '/mobile-development',
    desc: 'Native and cross-platform mobile apps for iOS and Android — designed for retention, built for scale, shipped to the stores.',
    deliverables: ['iOS & Android apps', 'Cross-platform builds', 'App Store optimization', 'Push & offline support', 'Analytics & crash reporting'],
    stack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
  },
  {
    num: '03',
    title: 'Shopify / WordPress Websites',
    path: '/contact',
    desc: 'E-commerce and content websites on Shopify and WordPress — custom themes, plugin integration, and conversion-first design.',
    deliverables: ['Custom theme development', 'Plugin & app integration', 'Store migration', 'Checkout optimization', 'Content architecture'],
    stack: ['Shopify', 'Liquid', 'WordPress', 'WooCommerce', 'PHP'],
  },
  {
    num: '04',
    title: 'AI / ML Integration',
    path: '/contact',
    desc: 'Practical AI — chatbots, recommendations, forecasting and document intelligence wired into your existing product and data.',
    deliverables: ['LLM-powered features', 'Chatbots & assistants', 'Predictive analytics', 'Computer vision', 'Workflow automation'],
    stack: ['OpenAI', 'LangChain', 'Python', 'TensorFlow', 'Vector DBs'],
  },
  {
    num: '05',
    title: 'UI/UX Design',
    path: '/contact',
    desc: 'Human-centered design that converts — research, wireframes, interactive prototypes and full design systems.',
    deliverables: ['User research', 'Wireframing', 'Interactive prototypes', 'Design systems', 'Usability audits'],
    stack: ['Figma', 'Design tokens', 'Accessibility', 'Motion'],
  },
  {
    num: '06',
    title: 'Technical Consulting',
    path: '/contact',
    desc: 'Senior engineering guidance — architecture reviews, tech selection, performance audits and delivery roadmaps.',
    deliverables: ['Architecture review', 'Performance audits', 'Team augmentation', 'Tech strategy', 'Due diligence'],
    stack: ['Audits', 'Roadmaps', 'Mentoring', 'DevOps'],
  },
];

const ServicesPage = () => {
  return (
    <>
      <Helmet>
        <title>Services — Partners</title>
        <meta name="description" content="Web development, mobile apps, Shopify/WordPress, AI/ML integration, UI/UX design and consulting — full-cycle product engineering from Partners." />
        <link rel="canonical" href="https://partners.com/services" />
      </Helmet>

      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">Services</span>
          <h1 className="h1" style={{ marginTop: 20 }}>
            Everything a product<br />needs to <span className="accent">ship.</span>
          </h1>
          <p className="lede">
            Six disciplines, one team. Every engagement includes senior engineers,
            transparent communication and a process built around your launch date.
          </p>
        </div>
      </section>

      <section style={{ paddingBottom: 96 }}>
        <div className="shell">
          {SERVICES.map((s) => (
            <div key={s.num} className="list-row" style={{ gridTemplateColumns: '64px 1.2fr 2fr auto', alignItems: 'start' }}>
              <span className="row-index">{s.num}</span>
              <div>
                <h3 style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.9rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 16px' }}>
                  {s.title}
                </h3>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {s.stack.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
              </div>
              <div>
                <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.95rem', margin: '0 0 16px' }}>{s.desc}</p>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', columns: 2, gap: 32 }}>
                  {s.deliverables.map((d) => (
                    <li key={d} className="mono" style={{ fontSize: '0.72rem', letterSpacing: '0.06em', color: 'var(--muted)', padding: '4px 0', breakInside: 'avoid' }}>
                      → {d}
                    </li>
                  ))}
                </ul>
              </div>
              <Link to={s.path} className="arrow">↗</Link>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--line)' }} />
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
