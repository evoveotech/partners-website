import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { name: 'Services', path: '/services', num: '01' },
  { name: 'Work', path: '/portfolio', num: '02' },
  { name: 'About', path: '/about', num: '03' },
  { name: 'Careers', path: '/careers', num: '04' },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          borderBottom: '1px solid var(--line)',
          background: scrolled ? 'var(--bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'background 0.3s ease',
        }}
      >
        <div className="shell" style={{ display: 'flex', alignItems: 'stretch', height: 72 }}>
          {/* wordmark */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontWeight: 700,
              fontSize: '1.25rem',
              letterSpacing: '-0.02em',
              paddingRight: 28,
              borderRight: '1px solid var(--line)',
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                background: 'var(--accent)',
                display: 'inline-block',
              }}
            />
            partners
          </Link>

          {/* desktop nav */}
          <nav className="hidden lg:flex" style={{ alignItems: 'stretch', marginLeft: 'auto' }}>
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.path;
              return (
                <button
                  key={link.name}
                  onClick={() => go(link.path)}
                  className="mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '0 22px',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: active ? 'var(--accent)' : 'var(--ink)',
                    background: 'transparent',
                    border: 'none',
                    borderLeft: '1px solid var(--line)',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ color: 'var(--muted)', fontSize: '0.62rem' }}>{link.num}</span>
                  {link.name}
                </button>
              );
            })}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0 22px',
                borderLeft: '1px solid var(--line)',
              }}
            >
            </div>
            <button
              onClick={() => go('/contact')}
              className="mono"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '0 26px',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--on-accent)',
                background: 'var(--accent)',
                border: 'none',
                borderLeft: '1px solid var(--line)',
                cursor: 'pointer',
              }}
            >
              Start a project ↗
            </button>
          </nav>

          {/* mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden mono"
            aria-label="Toggle menu"
            style={{
              marginLeft: 'auto',
              padding: '0 8px',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--ink)',
              background: 'transparent',
              border: 'none',
              borderLeft: '1px solid var(--line)',
              cursor: 'pointer',
            }}
          >
            {isMobileMenuOpen ? 'Close ×' : 'Menu ≡'}
          </button>
        </div>
      </header>

      {/* mobile menu overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              inset: 0,
              top: 72,
              zIndex: 40,
              background: 'var(--bg)',
              borderTop: '1px solid var(--line)',
            }}
          >
            <nav className="shell" style={{ paddingTop: 32, display: 'flex', flexDirection: 'column' }}>
              {[...NAV_LINKS, { name: 'Contact', path: '/contact', num: '05' }].map((link) => (
                <button
                  key={link.name}
                  onClick={() => go(link.path)}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 20,
                    padding: '22px 0',
                    fontSize: '2.4rem',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: 'var(--ink)',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid var(--line)',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>
                    {link.num}
                  </span>
                  {link.name}
                </button>
              ))}
              <div style={{ paddingTop: 28 }}>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
