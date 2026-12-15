import React, { useState } from 'react';
import { ARTICLES, CASE_STUDIES, CLIENT_LOGOS, WHITEPAPERS } from '../data/siteData';

export function ClientsPage({ navigate }) {
  const [industry, setIndustry] = useState('All');
  const industries = ['All', 'HealthTech', 'FinTech', 'Cloud & FinOps', 'Cloud Security', 'AIOps & Infra'];

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const filtered =
    industry === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.industry === industry);

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <span>Clientele</span>
          </div>
          <span className="kicker">Clientele &amp; Case Studies</span>
          <h1>Built. Secured. Scaled.</h1>
          <p className="page-lead">Verified outcomes across HealthTech, FinTech, Cloud &amp; Mobility.</p>
        </div>
      </section>

      <section className="client-strip">
        <div className="container">
          <div className="logo-rail">
            {CLIENT_LOGOS.map((c) => (
              <div key={c.name} className="client-logo-pill">
                <span className="client-mark">{c.mark}</span>
                <div>
                  <strong>{c.name}</strong>
                  <small>{c.sector}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="filter-bar">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                className={`filter-chip ${industry === ind ? 'active' : ''}`}
                onClick={() => setIndustry(ind)}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="case-grid-2">
            {filtered.map((cs) => (
              <article className={`case-card accent-${cs.accent}`} key={cs.id}>
                <div className="case-meta">
                  <span className="pillar-badge">{cs.industry}</span>
                  <strong>{cs.client}</strong>
                </div>
                <h3>{cs.headline}</h3>
                <p>{cs.summary}</p>
                <div className="metric-row">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
                <div className="stack-chips" style={{ marginTop: 12 }}>
                  {cs.servicesUsed.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <blockquote className="case-quote">
                  “{cs.quote}”
                  <footer>— {cs.quoteAuthor}</footer>
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ArticlesPage({ navigate }) {
  const [cat, setCat] = useState('All');
  const categories = ['All', 'Rapid Delivery', 'FinOps', 'Cloud & DevOps', 'Security', 'Engineering', 'Technical Staffing'];

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const filtered = cat === 'All' ? ARTICLES : ARTICLES.filter((a) => a.category === cat);

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <span>Articles</span>
          </div>
          <span className="kicker">Engineering Blog</span>
          <h1>Field notes from production.</h1>
          <p className="page-lead">Rapid delivery, AWS FinOps, CI/CD, security &amp; mobile performance.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="filter-bar">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`filter-chip ${cat === c ? 'active' : ''}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="capability-grid">
            {filtered.map((art) => (
              <article className={`capability-card accent-${art.accent}`} key={art.slug}>
                <div className="card-top-row">
                  <span className="pillar-badge">{art.category}</span>
                  <small>{art.readTime}</small>
                </div>
                <h3>{art.title}</h3>
                <p>{art.excerpt}</p>
                <div className="card-footer-row">
                  <small>{art.date}</small>
                  <a
                    href={`/articles/${art.slug}`}
                    onClick={(e) => go(e, `/articles/${art.slug}`)}
                  >
                    Read article →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ArticleDetailPage({ slug, navigate }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const article = ARTICLES.find((a) => a.slug === slug) || ARTICLES[0];
  const others = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container container-narrow">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <a href="/articles" onClick={(e) => go(e, '/articles')}>Articles</a>
            <span>/</span>
            <span>{article.category}</span>
          </div>
          <div className="hero-badge-row">
            <span className="pillar-badge">{article.category}</span>
            <span className="meta-muted">{article.date} · {article.readTime}</span>
          </div>
          <h1>{article.title}</h1>
          <p className="page-lead">{article.excerpt}</p>
          <div className="author-line">By {article.author}</div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container container-narrow">
          <div className="reader-body">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="reader-section">
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="reader-footer-cta">
            <div>
              <strong>Want to apply this architecture to your roadmap?</strong>
              <p>Talk directly with our engineering team—no sales pitch, just practical architecture.</p>
            </div>
            <a href="/contact" className="button button-primary" onClick={(e) => go(e, '/contact')}>
              Discuss with Teknocratz →
            </a>
          </div>

          <div className="related-strip">
            <h3>More Engineering Articles</h3>
            <div className="article-stack">
              {others.map((o) => (
                <a
                  key={o.slug}
                  href={`/articles/${o.slug}`}
                  className="article-row-card"
                  onClick={(e) => go(e, `/articles/${o.slug}`)}
                >
                  <div className="article-row-meta">
                    <span className="pillar-badge">{o.category}</span>
                    <span>{o.readTime}</span>
                  </div>
                  <h4>{o.title}</h4>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function WhitepapersPage({ navigate }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <span>Whitepapers</span>
          </div>
          <span className="kicker">Playbooks &amp; Blueprints</span>
          <h1>Technical Whitepapers</h1>
          <p className="page-lead">Read online, export Markdown, or print PDF.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="case-grid-2">
            {WHITEPAPERS.map((wp) => (
              <article className={`wp-library-card accent-${wp.accent}`} key={wp.slug}>
                <div className="wp-badge-row">
                  <span className="pillar-badge">{wp.category}</span>
                  <small>{wp.pages} · {wp.published}</small>
                </div>
                <h3>{wp.title}</h3>
                <p className="wp-subtitle">{wp.subtitle}</p>
                <ul className="mini-checklist">
                  {wp.keyTakeaways.slice(0, 3).map((t) => (
                    <li key={t}>✓ {t}</li>
                  ))}
                </ul>
                <div className="card-footer-row">
                  <small>{wp.edition}</small>
                  <a
                    href={`/whitepapers/${wp.slug}`}
                    className="button button-primary button-sm"
                    onClick={(e) => go(e, `/whitepapers/${wp.slug}`)}
                  >
                    Read &amp; Export →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function WhitepaperDetailPage({ slug, navigate }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const wp = WHITEPAPERS.find((w) => w.slug === slug) || WHITEPAPERS[0];

  const downloadMarkdown = () => {
    const md = [
      `# ${wp.title}`,
      `> ${wp.subtitle}`,
      ``,
      `**Publisher:** Teknocratz (https://teknocratz.com)  `,
      `**Category:** ${wp.category} | **Edition:** ${wp.edition} | **Published:** ${wp.published}`,
      ``,
      `## Abstract`,
      wp.abstract,
      ``,
      `## Key Takeaways`,
      ...wp.keyTakeaways.map((k) => `- ${k}`),
      ``,
      ...wp.chapters.flatMap((ch) => [`## ${ch.title}`, ch.content, '']),
      `---`,
      `Contact Teknocratz Engineering: crm@teknocratz.com`,
    ].join('\n');

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${wp.slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container container-narrow">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <a href="/whitepapers" onClick={(e) => go(e, '/whitepapers')}>Whitepapers</a>
            <span>/</span>
            <span>{wp.category}</span>
          </div>
          <div className="hero-badge-row">
            <span className="pillar-badge">{wp.category}</span>
            <span className="meta-muted">{wp.pages} · {wp.edition} · {wp.published}</span>
          </div>
          <h1>{wp.title}</h1>
          <p className="page-lead">{wp.subtitle}</p>
          <div className="hero-actions">
            <button type="button" className="button button-primary" onClick={downloadMarkdown}>
              Download Whitepaper (.md) ↓
            </button>
            <button type="button" className="button button-outline" onClick={() => window.print()}>
              Print / Save as PDF
            </button>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container container-narrow">
          <div className="detail-card" style={{ marginBottom: 24 }}>
            <h3>Executive Abstract &amp; Key Findings</h3>
            <p style={{ marginBottom: 14 }}>{wp.abstract}</p>
            <ul className="feature-checklist">
              {wp.keyTakeaways.map((k) => (
                <li key={k}>
                  <span className="check-badge">✓</span>
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reader-body">
            {wp.chapters.map((ch) => (
              <section key={ch.title} className="reader-section">
                <h2>{ch.title}</h2>
                <p>{ch.content}</p>
              </section>
            ))}
          </div>

          <div className="reader-footer-cta">
            <div>
              <strong>Need a tailored architecture session for your team?</strong>
              <p>Book a 45-minute technical workshop with the authors of this whitepaper.</p>
            </div>
            <a href="/contact" className="button button-primary" onClick={(e) => go(e, '/contact')}>
              Book Workshop →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
