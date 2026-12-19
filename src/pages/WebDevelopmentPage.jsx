import ServiceDetail from '@/components/ServiceDetail';

const WebDevelopmentPage = () => (
  <ServiceDetail
    eyebrow="Service — 01"
    title="Web development, done"
    accentWord="properly."
    lede="Marketing sites that load instantly, web apps that scale cleanly, and platforms your team can actually maintain. We build for the browser like it matters — because it does."
    meta={['React / Next.js', 'SEO-ready', 'Core Web Vitals green', 'Accessible by default']}
    canonical="https://partners.com/web-development"
    offerings={[
      { title: 'Custom web applications', desc: 'Dashboards, portals, SaaS products and internal tools — architected for growth, not rewrites.' },
      { title: 'E-commerce builds', desc: 'Storefronts with fast catalogs, clean checkout flows and integrations your ops team will love.' },
      { title: 'CMS & content platforms', desc: 'Headless or traditional — editorial workflows that make publishing painless.' },
      { title: 'API & integrations', desc: 'REST and GraphQL layers that connect your product to payments, CRMs, and everything else.' },
      { title: 'Performance rescue', desc: 'Slow site? We audit, fix Core Web Vitals, and leave you with a measurable speed budget.' },
      { title: 'Design engineering', desc: 'Pixel-faithful builds with motion and interaction that make the brand feel premium.' },
    ]}
    stack={['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Tailwind', 'Vercel', 'AWS']}
    outcomes={[
      'Sub-second first paint on every page',
      'SEO structure that actually ranks',
      'CI/CD with preview deploys per branch',
      'Analytics and error tracking wired in',
      'Documentation your next dev will thank you for',
    ]}
  />
);

export default WebDevelopmentPage;
