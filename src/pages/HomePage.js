import React, { useState } from 'react';
import {
  ARTICLES,
  CASE_STUDIES,
  CLIENT_LOGOS,
  DELIVERY_STEPS,
  SERVICES,
  WHITEPAPERS,
} from '../data/siteData';

const INDUSTRIES = [
  { name: 'HealthTech', icon: '✚', tag: 'Clinical & 3D MedEd', accent: 'coral' },
  { name: 'FinTech', icon: '◈', tag: 'High-Trust Finance', accent: 'green' },
  { name: 'Cloud & FinOps', icon: '☁', tag: 'AWS / Azure Scale', accent: 'blue' },
  { name: 'Mobility', icon: '◎', tag: 'Fleet & Field Apps', accent: 'gold' },
  { name: 'Enterprise SaaS', icon: '▣', tag: 'Multi-Tenant Portals', accent: 'blue' },
  { name: 'Cyber Security', icon: '◇', tag: 'Zero-Trust & SOC 2', accent: 'coral' },
];

function CoverArt({ accent, label }) {
  const palette = {
    coral: ['#f46b6b', '#f7b136'],
    blue: ['#4f7df3', '#56c28e'],
    green: ['#2fb377', '#4f7df3'],
    gold: ['#f7b136', '#f46b6b'],
  }[accent] || ['#4f7df3', '#2fb377'];

  return (
    <div className={`editorial-cover cover-${accent}`} aria-hidden="true">
      <svg viewBox="0 0 360 150" preserveAspectRatio="none" className="cover-svg">
        <defs>
          <linearGradient id={`g-${accent}-${label.replace(/\W/g, '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette[0]} stopOpacity="0.88" />
            <stop offset="100%" stopColor={palette[1]} stopOpacity="0.88" />
          </linearGradient>
        </defs>
        <rect width="360" height="150" fill={`url(#g-${accent}-${label.replace(/\W/g, '')})`} />
        <circle cx="305" cy="30" r="64" fill="#ffffff" fillOpacity="0.14" />
        <circle cx="48" cy="135" r="54" fill="#000000" fillOpacity="0.14" />
        <path
          d="M0 115 Q90 70 180 105 T360 80"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.32"
          strokeWidth="2"
        />
        <path
          d="M24 34 L76 34 L94 52"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        <circle cx="98" cy="56" r="4" fill="#ffffff" fillOpacity="0.85" />
      </svg>
      <span className="cover-tag">{label}</span>
    </div>
  );
}

export function HomePage({ navigate }) {
  const [activeSvcIdx, setActiveSvcIdx] = useState(0);
  const activeSvc = SERVICES[activeSvcIdx] || SERVICES[0];

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const marqueeItems = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div className="page-home">
      {/* 1. CINEMATIC EDITORIAL HERO */}
      <section className="hero-editorial">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="container hero-ed-inner">
          <div className="hero-ed-copy">
            <div className="eyebrow">
              <span className="pulse-dot" />
              1-Week Discovery &amp; PoC · Continuous Support
            </div>
            <h1>
              Engineering your
              <br />
              <span>Digital Future.</span>
            </h1>
            <p className="hero-ed-sub">
              Web, mobile, cloud, FinOps &amp; vetted pods — validated in a week, supported continuously.
            </p>
            <div className="hero-actions">
              <a
                href="/contact"
                className="button button-primary button-lg"
                onClick={(e) => go(e, '/contact')}
              >
                Start a project <span>→</span>
              </a>
              <a
                href="/clients"
                className="button button-outline button-lg"
                onClick={(e) => go(e, '/clients')}
              >
                Explore Clientele <span>↗</span>
              </a>
            </div>
          </div>

          {/* Interactive Live Pillar Switcher Card */}
          <div className="hero-ed-stage">
            <div className="stage-card">
              <div className="stage-header">
                <span className="stage-status">
                  <i /> Live Delivery Pod
                </span>
                <span className="stage-ver">teknocratz.com</span>
              </div>
              <div className="stage-kpi-grid">
                <div className="stage-kpi kpi-coral">
                  <strong>1 Week</strong>
                  <span>Discovery &amp; PoC</span>
                </div>
                <div className="stage-kpi kpi-blue">
                  <strong>Ongoing</strong>
                  <span>Continuous Support</span>
                </div>
                <div className="stage-kpi kpi-green">
                  <strong>38%</strong>
                  <span>Avg. Cloud Savings</span>
                </div>
                <div className="stage-kpi kpi-gold">
                  <strong>All Levels</strong>
                  <span>Mid to Principal Pods</span>
                </div>
              </div>
              <div className="stage-pillars">
                <a href="/services/web-platforms" onClick={(e) => go(e, '/services/web-platforms')}>
                  <span>Build</span> <b>Web &amp; Mobile ↗</b>
                </a>
                <a href="/services/cloud-devops" onClick={(e) => go(e, '/services/cloud-devops')}>
                  <span>Operate</span> <b>Cloud &amp; FinOps ↗</b>
                </a>
                <a href="/staffing" onClick={(e) => go(e, '/staffing')}>
                  <span>Grow</span> <b>Vetted Pods ↗</b>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC CLIENT MARQUEE */}
      <section className="marquee-band" aria-label="Clients and Platforms">
        <div className="marquee-track">
          {marqueeItems.map((c, idx) => (
            <a
              key={`${c.name}-${idx}`}
              href="/clients"
              className="marquee-pill"
              onClick={(e) => go(e, '/clients')}
            >
              <span className="client-mark">{c.mark}</span>
              <strong>{c.name}</strong>
              <small>{c.sector}</small>
            </a>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE SPLIT-PANEL CAPABILITIES SHOWCASE (SUCCESSIVE-STYLE) */}
      <section className="section-pad">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="kicker">Capabilities</span>
              <h2>Build it. Run it. Scale it.</h2>
            </div>
            <a href="/services" className="button button-outline" onClick={(e) => go(e, '/services')}>
              All 6 practices →
            </a>
          </div>

          <div className="split-showcase">
            <div className="split-nav" role="tablist" aria-label="Teknocratz Services">
              {SERVICES.map((svc, idx) => (
                <button
                  key={svc.slug}
                  type="button"
                  role="tab"
                  aria-selected={activeSvcIdx === idx}
                  className={`split-tab accent-${svc.accent} ${activeSvcIdx === idx ? 'active' : ''}`}
                  onClick={() => setActiveSvcIdx(idx)}
                >
                  <span className="split-num">0{idx + 1}</span>
                  <div className="split-tab-text">
                    <strong>{svc.title}</strong>
                    <small>{svc.pillar} · {svc.turnaround}</small>
                  </div>
                  <span className="split-arrow">→</span>
                </button>
              ))}
            </div>

            <div className={`split-stage accent-${activeSvc.accent}`} role="tabpanel">
              <div className="split-stage-top">
                <div className={`capability-icon ${activeSvc.accent}`}>{activeSvc.icon}</div>
                <span className="pillar-badge">{activeSvc.pillar} Practice</span>
                <span className="pillar-badge">{activeSvc.turnaround}</span>
              </div>

              <h3>{activeSvc.heroHeadline}</h3>

              <div className="split-outcomes">
                {activeSvc.outcomes.map((o) => (
                  <div key={o.label} className="split-outcome-tile">
                    <strong>{o.metric}</strong>
                    <span>{o.label}</span>
                  </div>
                ))}
              </div>

              <div className="split-caps">
                {activeSvc.capabilities.map((cap) => (
                  <div key={cap} className="split-cap-pill">
                    <span>✓</span> {cap}
                  </div>
                ))}
              </div>

              <div className="split-stage-footer">
                <div className="stack-chips">
                  {activeSvc.stack.slice(0, 4).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a
                  href={`/services/${activeSvc.slug}`}
                  className="button button-primary button-sm"
                  onClick={(e) => go(e, `/services/${activeSvc.slug}`)}
                >
                  Explore {activeSvc.title} →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE TRANSFORM (VISUAL ICON GRID) */}
      <section className="section-pad section-alt">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="kicker">Industries</span>
              <h2>Domain depth across regulated &amp; high-growth sectors.</h2>
            </div>
            <a href="/clients" className="text-link" onClick={(e) => go(e, '/clients')}>
              View Clientele ↗
            </a>
          </div>

          <div className="industry-grid">
            {INDUSTRIES.map((ind) => (
              <a
                key={ind.name}
                href="/clients"
                className={`industry-tile accent-${ind.accent}`}
                onClick={(e) => go(e, '/clients')}
              >
                <span className={`capability-icon ${ind.accent}`}>{ind.icon}</span>
                <strong>{ind.name}</strong>
                <small>{ind.tag}</small>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BENTO CASE STUDIES SHOWCASE */}
      <section className="section-pad">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="kicker">Clientele</span>
              <h2>Measurable production impact.</h2>
            </div>
            <a href="/clients" className="button button-outline" onClick={(e) => go(e, '/clients')}>
              All {CASE_STUDIES.length} case studies →
            </a>
          </div>

          <div className="bento-cases">
            <a
              href="/clients"
              className="bento-hero-case"
              onClick={(e) => go(e, '/clients')}
            >
              <CoverArt accent={CASE_STUDIES[0].accent} label={`${CASE_STUDIES[0].industry} · Flagship`} />
              <div className="bento-body">
                <div className="case-meta">
                  <strong>{CASE_STUDIES[0].client}</strong>
                  <span>View case study ↗</span>
                </div>
                <h3>{CASE_STUDIES[0].headline}</h3>
                <div className="metric-row">
                  {CASE_STUDIES[0].metrics.map((m) => (
                    <div key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </a>

            <div className="bento-side-col">
              {CASE_STUDIES.slice(1, 3).map((cs) => (
                <a
                  key={cs.id}
                  href="/clients"
                  className={`bento-side-case accent-${cs.accent}`}
                  onClick={(e) => go(e, '/clients')}
                >
                  <div className="case-meta">
                    <span className="pillar-badge">{cs.industry}</span>
                    <strong>{cs.client}</strong>
                  </div>
                  <h3>{cs.headline}</h3>
                  <div className="metric-row">
                    {cs.metrics.map((m) => (
                      <div key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. DELIVERY METHODOLOGY STRIP */}
      <section className="section-pad section-alt">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="kicker">Delivery Methodology</span>
              <h2>Discovery. Build. Continuous Support.</h2>
            </div>
            <a href="/rapid-delivery" className="button button-outline" onClick={(e) => go(e, '/rapid-delivery')}>
              Delivery playbook →
            </a>
          </div>
          <div className="steps-grid">
            {DELIVERY_STEPS.map((step) => (
              <article className="step-card" key={step.number}>
                <div className="step-top">
                  <span className="step-number">{step.number}</span>
                  <span className="step-phase">{step.phase}</span>
                </div>
                <div className="step-line" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <div className="stack-chips">
                  {step.deliverables.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. EDITORIAL MAGAZINE INSIGHTS (ARTICLES + WHITEPAPERS) */}
      <section className="section-pad">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="kicker">Thought Leadership</span>
              <h2>Articles &amp; Whitepapers</h2>
            </div>
            <div className="inline-actions">
              <a href="/articles" className="button button-outline" onClick={(e) => go(e, '/articles')}>
                Articles ({ARTICLES.length})
              </a>
              <a href="/whitepapers" className="button button-primary" onClick={(e) => go(e, '/whitepapers')}>
                Whitepapers ({WHITEPAPERS.length}) →
              </a>
            </div>
          </div>

          <div className="editorial-grid-3">
            {WHITEPAPERS.slice(0, 1).map((wp) => (
              <a
                key={wp.slug}
                href={`/whitepapers/${wp.slug}`}
                className="editorial-card"
                onClick={(e) => go(e, `/whitepapers/${wp.slug}`)}
              >
                <CoverArt accent={wp.accent} label="Whitepaper" />
                <div className="editorial-card-body">
                  <small>{wp.pages}</small>
                  <h4>{wp.title}</h4>
                  <span className="card-go">Read &amp; Export →</span>
                </div>
              </a>
            ))}
            {ARTICLES.slice(0, 2).map((art) => (
              <a
                key={art.slug}
                href={`/articles/${art.slug}`}
                className="editorial-card"
                onClick={(e) => go(e, `/articles/${art.slug}`)}
              >
                <CoverArt accent={art.accent} label={art.category} />
                <div className="editorial-card-body">
                  <small>{art.readTime} · {art.date}</small>
                  <h4>{art.title}</h4>
                  <span className="card-go">Read article →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="section-pad section-alt">
        <div className="container">
          <div className="cta-banner">
            <div>
              <span className="kicker">Ready to accelerate?</span>
              <h2>1-week Discovery &amp; PoC. Continuous support.</h2>
            </div>
            <div className="cta-banner-actions">
              <a href="/contact" className="button button-primary button-lg" onClick={(e) => go(e, '/contact')}>
                Start a project →
              </a>
              <a href="/sitemap" className="button button-outline button-lg" onClick={(e) => go(e, '/sitemap')}>
                Full Sitemap
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
