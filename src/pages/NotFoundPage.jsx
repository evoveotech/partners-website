import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <>
    <Helmet>
      <title>404 — Partners</title>
      <meta name="robots" content="noindex" />
    </Helmet>

    <section className="shell" style={{ paddingTop: 200, paddingBottom: 120, minHeight: '60vh' }}>
      <span className="eyebrow">Error 404</span>
      <h1 className="display" style={{ marginTop: 24 }}>
        This page<br />doesn&apos;t <span className="accent">exist.</span>
      </h1>
      <p className="lede" style={{ marginTop: 28 }}>
        The link might be broken, or the page moved. Let&apos;s get you back somewhere useful.
      </p>
      <div style={{ display: 'flex', gap: 12, marginTop: 40, flexWrap: 'wrap' }}>
        <Link to="/" className="btn btn-accent">← Back home</Link>
        <Link to="/portfolio" className="btn">See our work</Link>
      </div>
    </section>
  </>
);

export default NotFoundPage;
