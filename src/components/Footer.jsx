import { Link } from 'react-router-dom';

const COLS = [
  {
    title: 'Sitemap',
    links: [
      { name: 'Services', path: '/services' },
      { name: 'Work', path: '/portfolio' },
      { name: 'About', path: '/about' },
      { name: 'Careers', path: '/careers' },
      { name: 'FAQs', path: '/faqs' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  {
    title: 'Expertise',
    links: [
      { name: 'Web Development', path: '/web-development' },
      { name: 'Mobile Apps', path: '/mobile-development' },
      { name: 'Shopify / WordPress', path: '/services' },
      { name: 'AI / ML Integration', path: '/services' },
      { name: 'UI/UX Design', path: '/services' },
      { name: 'Consulting', path: '/services' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms & Conditions', path: '/terms' },
      { name: 'Licensing', path: '/licensing' },
    ],
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{ borderTop: '1px solid var(--line)' }}>
      {/* CTA strip */}
      <div className="shell" style={{ padding: '72px 24px', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <span className="eyebrow">Next step</span>
          <h2 className="h2" style={{ marginTop: 16, maxWidth: 560 }}>
            Have a project in mind? Let&apos;s talk.
          </h2>
        </div>
        <Link to="/contact" className="btn btn-accent">Start a project ↗</Link>
      </div>

      {/* link columns */}
      <div style={{ borderTop: '1px solid var(--line)' }}>
        <div
          className="shell"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 40,
            padding: '56px 24px',
          }}
        >
          <div>
            <span className="mono" style={{ fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              Contact
            </span>
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
              <a className="underline-link" href="mailto:info@partners.com">info@partners.com</a>
              <a className="underline-link" href="tel:+916582519480">+91 6582519480</a>
            </div>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <span className="mono" style={{ fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                {col.title}
              </span>
              <ul style={{ marginTop: 20, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="underline-link" style={{ fontSize: '0.9rem' }}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* bottom bar */}
      <div style={{ borderTop: '1px solid var(--line)' }}>
        <div
          className="shell"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 24px',
          }}
        >
          <span className="mono" style={{ fontSize: '0.68rem', letterSpacing: '0.1em', color: 'var(--muted)' }}>
            © {year} PARTNERS — ALL RIGHTS RESERVED
          </span>
          <span className="mono" style={{ fontSize: '0.68rem', letterSpacing: '0.1em', color: 'var(--muted)' }}>
            BUILT WITH OBSESSION IN SURAT
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mono underline-link"
            style={{ fontSize: '0.68rem', letterSpacing: '0.1em', background: 'none', border: 'none', borderBottom: '1px solid var(--line-strong)', cursor: 'pointer', color: 'var(--ink)', padding: 0, paddingBottom: 2 }}
          >
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
