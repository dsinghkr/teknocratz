import React, { useState } from 'react';
import { BRAND, SERVICES, SITEMAP_GROUPS } from '../data/siteData';

export function AboutPage({ navigate }) {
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
            <span>About Teknocratz</span>
          </div>
          <span className="kicker">Who We Are</span>
          <h1>Engineering built for momentum.</h1>
          <p className="page-lead">1-week Discovery &amp; PoC. Continuous support. Zero hiring drag.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container detail-grid-2">
          <div className="detail-card">
            <h3>Our Operating Principles</h3>
            <ul className="feature-checklist">
              <li>
                <span className="check-badge">01</span>
                <span><strong>Working PoCs beat slide decks.</strong> We validate architecture with a working PoC in one week so stakeholders decide on real software.</span>
              </li>
              <li>
                <span className="check-badge">02</span>
                <span><strong>Continuous engineering support.</strong> Ongoing post-launch support keeps every platform secure, fast, and evolving.</span>
              </li>
              <li>
                <span className="check-badge">03</span>
                <span><strong>FinOps &amp; Security by default.</strong> Private origins, edge caching, right-sized cloud resources, and clean IAM are standard—not upsells.</span>
              </li>
              <li>
                <span className="check-badge">04</span>
                <span><strong>Zero handoff friction.</strong> Full source ownership, Terraform modules, and documentation stay in your repositories.</span>
              </li>
            </ul>
          </div>

          <div className="detail-card">
            <h3>Teknocratz by the Numbers</h3>
            <div className="outcome-strip">
              <div className="outcome-box">
                <strong>1 Week</strong>
                <span>Discovery &amp; PoC</span>
              </div>
              <div className="outcome-box">
                <strong>Ongoing</strong>
                <span>Continuous support</span>
              </div>
              <div className="outcome-box">
                <strong>38%</strong>
                <span>Avg. cloud savings</span>
              </div>
              <div className="outcome-box">
                <strong>All Levels</strong>
                <span>Mid to Principal talent</span>
              </div>
            </div>
            <div style={{ marginTop: 22 }}>
              <a href="/contact" className="button button-primary" onClick={(e) => go(e, '/contact')}>
                Talk to our engineering team →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ContactPage({ navigate }) {
  const [submitted, setSubmitted] = useState(false);

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const sendBrief = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = data.get('service') || 'General Inquiry';
    const subject = encodeURIComponent(`[Teknocratz Brief] ${service} — ${data.get('name')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nWork Email: ${data.get('email')}\nCompany: ${data.get('company') || 'N/A'}\nFocus Area: ${service}\n\nProject Brief:\n${data.get('message')}`
    );
    setSubmitted(true);
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <span>Contact &amp; Project Brief</span>
          </div>
          <span className="kicker">Start a Project</span>
          <h1>Let’s get it moving.</h1>
          <p className="page-lead">Talk directly with a principal architect — no sales pitch.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container contact-grid">
          <div className="contact-copy">
            <div className="detail-card">
              <h3>Direct Engineering Contact</h3>
              <p>Skip sales qualification calls. Send a brief or email us directly.</p>
              <a className="email-link" href={`mailto:${BRAND.email}`}>
                <span>@</span>
                <div>
                  <small>Direct email</small>
                  <strong>{BRAND.email}</strong>
                </div>
              </a>
              <div className="office-meta">
                <div>
                  <small>Office</small>
                  <strong>{BRAND.address}</strong>
                </div>
                <div>
                  <small>GSTIN</small>
                  <code>{BRAND.gstin}</code>
                </div>
              </div>
              <ul className="mini-checklist" style={{ marginTop: 18 }}>
                <li>✓ Same-day response from a senior architect</li>
                <li>✓ 1-week Discovery &amp; PoC proposals</li>
                <li>✓ 5-day AWS FinOps &amp; security posture audits</li>
                <li>✓ Engineers across all career levels &amp; skills</li>
              </ul>
            </div>
          </div>

          <form className="brief-form" onSubmit={sendBrief}>
            <div className="field-row">
              <label>
                Your name *
                <input required name="name" type="text" placeholder="Jane Smith" />
              </label>
              <label>
                Work email *
                <input required name="email" type="email" placeholder="jane@company.com" />
              </label>
            </div>
            <div className="field-row">
              <label>
                Company / Organization
                <input name="company" type="text" placeholder="Acme Corp" />
              </label>
              <label>
                Primary Focus
                <select name="service" defaultValue="Web Platforms & SaaS">
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.pillar} · {s.title}
                    </option>
                  ))}
                  <option value="1-Week Discovery & PoC">1-Week Discovery &amp; PoC</option>
                </select>
              </label>
            </div>
            <label>
              What can we help you deliver? *
              <textarea
                required
                name="message"
                rows="5"
                placeholder="Tell us about your web/mobile platform, AWS cost optimization goal, security audit, or engineering role..."
              />
            </label>
            <button className="button button-primary" type="submit">
              Send project brief →
            </button>
            {submitted && (
              <div className="form-success">
                Opening your email client to send your brief to <strong>{BRAND.email}</strong>.
              </div>
            )}
            <small className="form-note">
              No lengthy sales process. By submitting, you acknowledge our{' '}
              <a
                href="/privacy-policy"
                className="inline-link"
                onClick={(e) => go(e, '/privacy-policy')}
              >
                Privacy &amp; Cookie Policy
              </a>
              .
            </small>
          </form>
        </div>
      </section>
    </div>
  );
}

export function SitemapPage({ navigate }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const totalRoutes = SITEMAP_GROUPS.reduce((acc, g) => acc + g.links.length, 0);

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <span>Sitemap</span>
          </div>
          <span className="kicker">Directory</span>
          <h1>Sitemap ({totalRoutes} Pages)</h1>
          <p className="page-lead">
            Every route on teknocratz.com ·{' '}
            <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="inline-link">
              /sitemap.xml
            </a>
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container sitemap-grid">
          {SITEMAP_GROUPS.map((group) => (
            <div className="sitemap-card" key={group.title}>
              <div className="sitemap-card-head">
                <h3>{group.title}</h3>
                <span>{group.links.length}</span>
              </div>
              <ul className="sitemap-list">
                {group.links.map((item) => (
                  <li key={item.path}>
                    {item.external ? (
                      <a href={item.path} target="_blank" rel="noreferrer">
                        <strong>{item.label} ↗</strong>
                        <small>{item.desc}</small>
                        <code>{item.path}</code>
                      </a>
                    ) : (
                      <a href={item.path} onClick={(e) => go(e, item.path)}>
                        <strong>{item.label}</strong>
                        <small>{item.desc}</small>
                        <code>{item.path}</code>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage({ navigate, onOpenCookiePrefs }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container container-narrow">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <span>Privacy &amp; Cookie Policy</span>
          </div>
          <span className="kicker">GDPR &amp; Data Protection</span>
          <h1>Privacy &amp; Cookie Policy</h1>
          <p className="page-lead">
            Last updated: December 2026 · Controller: Teknocratz ({BRAND.email})
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="button button-primary button-sm"
              onClick={onOpenCookiePrefs}
            >
              Manage Cookie Preferences
            </button>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container container-narrow reader-body">
          <section className="reader-section">
            <h2>1. Who We Are &amp; Scope</h2>
            <p>
              Teknocratz operates <strong>{BRAND.domain}</strong>. For inquiries submitted through
              our website, Teknocratz acts as the <strong>Data Controller</strong> under EU/UK GDPR.
              When engineering or operating cloud systems on behalf of enterprise clients, Teknocratz
              acts as a <strong>Data Processor</strong> governed by a written Data Processing
              Agreement (DPA) and Standard Contractual Clauses (SCCs).
            </p>
          </section>

          <section className="reader-section">
            <h2>2. Data We Collect &amp; Legal Basis</h2>
            <p>
              <strong>Project &amp; Contact Inquiries:</strong> Name, work email, organization, and
              project brief details you voluntarily send to <strong>{BRAND.email}</strong> (Legal
              basis: Legitimate Interest / Steps prior to entering a contract, Art. 6(1)(b) &amp;
              6(1)(f)). We do not sell personal data or collect sensitive special-category data on
              this website.
            </p>
          </section>

          <section className="reader-section">
            <h2>3. Cookies &amp; Local Storage</h2>
            <p>
              <strong>Strictly Necessary Storage:</strong> We store your Light/Dark theme selection
              (<code>teknocratz_theme</code>) and cookie consent choice (
              <code>teknocratz_cookie_consent_v1</code>) locally in your browser. Optional analytics
              or marketing scripts remain disabled unless you explicitly click{' '}
              <strong>Accept All</strong> or enable them in Cookie Preferences.
            </p>
          </section>

          <section className="reader-section">
            <h2>4. Sub-Processors, Security &amp; Retention</h2>
            <p>
              Our website is served over TLS 1.3 via Netlify Edge, with source and enterprise
              infrastructure governed by least-privilege IAM, encryption in transit and at rest, and
              documented access controls. Inquiry records are retained only as long as needed to
              respond or fulfill active engagements (and purged within 24 months of inactivity).
            </p>
          </section>

          <section className="reader-section">
            <h2>5. Your GDPR Data Subject Rights</h2>
            <p>
              You have the right to request <strong>access</strong>, <strong>rectification</strong>,{' '}
              <strong>erasure</strong> (“Right to be Forgotten”), <strong>restriction</strong>,{' '}
              <strong>data portability</strong>, or to <strong>withdraw consent</strong> at any time.
              Email <strong>{BRAND.email}</strong> with the subject <em>“Privacy / DSAR Request”</em>{' '}
              and we will respond within 30 calendar days.
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
