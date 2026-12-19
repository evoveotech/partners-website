import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    category: 'General',
    questions: [
      { q: 'What services does Partners provide?', a: 'We offer comprehensive technology solutions including web development, mobile app development, Shopify/WordPress websites, AI/ML integration, and digital transformation services.' },
      { q: 'How long does a typical project take?', a: 'Project timelines vary based on complexity and scope. Most projects range from 2-6 months. We provide detailed timelines during the initial consultation.' },
      { q: 'Do you work with startups?', a: 'Absolutely! We love working with startups. We offer flexible engagement models and can scale our involvement based on your needs and budget.' },
    ],
  },
  {
    category: 'Technical',
    questions: [
      { q: 'What technologies do you specialize in?', a: 'We work with modern tech stacks including React, Node.js, Python, cloud platforms (AWS, GCP, Azure), and various AI/ML frameworks.' },
      { q: 'Do you provide ongoing support after launch?', a: 'Yes, we offer comprehensive post-launch support including maintenance, bug fixes, and updates. We have flexible support packages available.' },
      { q: 'Can you integrate with existing systems?', a: 'Definitely! We specialize in seamless integrations with legacy systems, databases, and third-party services.' },
    ],
  },
  {
    category: 'Pricing & Process',
    questions: [
      { q: 'How do you determine pricing?', a: 'Our pricing is based on project scope, complexity, technology stack, and timeline. We provide detailed quotes after understanding your requirements.' },
      { q: 'Do you offer flexible payment terms?', a: 'Yes, we offer various payment models including milestone-based payments, monthly retainers, and fixed-price contracts.' },
      { q: 'What is your development process?', a: 'We follow Agile methodology with regular sprints, weekly updates, and continuous client collaboration to ensure project success.' },
    ],
  },
];

const FAQsPage = () => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState('0-0');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.map((cat) => ({
      ...cat,
      questions: cat.questions.filter(
        (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      ),
    })).filter((cat) => cat.questions.length > 0);
  }, [query]);

  return (
    <>
      <Helmet>
        <title>FAQs — Partners</title>
        <meta name="description" content="Answers to common questions about custom software development, web apps, mobile apps, pricing and process at Partners." />
        <link rel="canonical" href="https://partners.com/faqs" />
      </Helmet>

      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">FAQs</span>
          <h1 className="h1" style={{ marginTop: 20 }}>
            Questions,<br /><span className="accent">answered.</span>
          </h1>
          <div className="field" style={{ maxWidth: 480, marginTop: 36 }}>
            <input
              type="search"
              placeholder="Search questions…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search FAQs"
            />
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 0 96px' }}>
        <div className="shell">
          {filtered.map((cat, ci) => (
            <div key={cat.category} style={{ marginBottom: 56 }}>
              <span className="eyebrow" style={{ marginBottom: 24, display: 'inline-flex' }}>{cat.category}</span>
              <div style={{ borderTop: '1px solid var(--line)' }}>
                {cat.questions.map((item, qi) => {
                  const id = `${ci}-${qi}`;
                  const isOpen = open === id;
                  return (
                    <div key={id} style={{ borderBottom: '1px solid var(--line)' }}>
                      <button
                        onClick={() => setOpen(isOpen ? '' : id)}
                        aria-expanded={isOpen}
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 24,
                          padding: '22px 0',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          textAlign: 'left',
                          color: 'var(--ink)',
                          fontSize: '1.05rem',
                          fontWeight: 600,
                          fontFamily: 'inherit',
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {item.q}
                        <span className="mono" style={{ color: 'var(--accent)', fontSize: '1.1rem', flexShrink: 0 }}>
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="rise" style={{ color: 'var(--muted)', lineHeight: 1.7, margin: '0 0 22px', maxWidth: '68ch' }}>
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="mono" style={{ color: 'var(--muted)', padding: '48px 0', textAlign: 'center' }}>
              No questions match &ldquo;{query}&rdquo;
            </p>
          )}

          <div style={{ marginTop: 40, padding: '32px 0', borderTop: '1px solid var(--line)', display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between' }}>
            <p style={{ margin: 0, color: 'var(--muted)' }}>Still have a question?</p>
            <Link to="/contact" className="btn btn-accent">Ask us directly ↗</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQsPage;
