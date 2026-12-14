import React from 'react';
import { CASE_STUDIES, DELIVERY_STEPS, SERVICES } from '../data/siteData';

export function ServicesOverviewPage({ navigate }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const pillars = ['Build', 'Operate', 'Grow'];

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <span>Services</span>
          </div>
          <span className="kicker">Capabilities</span>
          <h1>Build it. Run it. Scale it.</h1>
          <p className="page-lead">Six specialized practices — zero agency drag.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          {pillars.map((pillar) => {
            const list = SERVICES.filter((s) => s.pillar === pillar);
            return (
              <div className="pillar-block" key={pillar}>
                <div className="pillar-header">
                  <h2>{pillar}</h2>
                  <span>
                    {pillar === 'Build'
                      ? 'Rapid Web & Mobile Application Delivery'
                      : pillar === 'Operate'
                      ? 'Cloud Foundations, DevOps, FinOps & Security'
                      : 'Embedded Senior Technical Talent & Pods'}
                  </span>
                </div>
                <div className="capability-grid">
                  {list.map((item) => (
                    <article className={`capability-card accent-${item.accent}`} key={item.slug}>
                      <div className="card-top-row">
                        <div className={`capability-icon ${item.accent}`}>{item.icon}</div>
                        <span className="pillar-badge">{item.turnaround}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                      <ul className="mini-checklist">
                        {item.capabilities.slice(0, 3).map((c) => (
                          <li key={c}>✓ {c}</li>
                        ))}
                      </ul>
                      <div className="card-footer-row">
                        <div className="stack-chips">
                          {item.stack.slice(0, 3).map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                        <a
                          href={`/services/${item.slug}`}
                          onClick={(e) => go(e, `/services/${item.slug}`)}
                        >
                          Full practice →
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ServiceDetailPage({ slug, navigate }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const relatedCases = CASE_STUDIES.filter((cs) =>
    cs.servicesUsed.includes(service.title)
  );

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <a href="/services" onClick={(e) => go(e, '/services')}>Services</a>
            <span>/</span>
            <span>{service.title}</span>
          </div>
          <div className="hero-badge-row">
            <span className="pillar-badge">{service.pillar} Practice</span>
            <span className="pillar-badge">{service.turnaround}</span>
          </div>
          <h1>{service.heroHeadline}</h1>
          <p className="page-lead">{service.summary}</p>
          <div className="hero-actions">
            <a href="/contact" className="button button-primary" onClick={(e) => go(e, '/contact')}>
              Scope a {service.title} engagement →
            </a>
            <a href="/services" className="button button-outline" onClick={(e) => go(e, '/services')}>
              ← All Services
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container detail-grid-2">
          <div className="detail-card">
            <h3>What We Deliver</h3>
            <ul className="feature-checklist">
              {service.capabilities.map((cap) => (
                <li key={cap}>
                  <span className="check-badge">✓</span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-card">
            <h3>Target Outcomes &amp; Architecture Stack</h3>
            <div className="outcome-strip">
              {service.outcomes.map((o) => (
                <div key={o.label} className="outcome-box">
                  <strong>{o.metric}</strong>
                  <span>{o.label}</span>
                </div>
              ))}
            </div>
            <h4 className="sub-label">Core Technologies</h4>
            <div className="skill-pills">
              {service.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {relatedCases.length > 0 && (
        <section className="section-pad section-alt">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="kicker">Proven in Production</span>
                <h2>Related Client Case Studies</h2>
              </div>
              <a href="/clients" className="button button-outline" onClick={(e) => go(e, '/clients')}>
                View all clients →
              </a>
            </div>
            <div className="case-grid-2">
              {relatedCases.map((cs) => (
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
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export function RapidDeliveryPage({ navigate }) {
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
            <span>Rapid Delivery</span>
          </div>
          <span className="kicker">1-Week Discovery &amp; PoC · Continuous Support</span>
          <h1>Validate in a week. Scale with confidence.</h1>
          <p className="page-lead">Architecture-first Discovery &amp; PoC backed by continuous engineering support.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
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
                <ul className="mini-checklist">
                  {step.deliverables.map((d) => (
                    <li key={d}>✓ {d}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="cta-banner" style={{ marginTop: 32 }}>
            <div>
              <span className="kicker">Read the Full Blueprint</span>
              <h2>Download the 1-Week Discovery &amp; PoC Delivery Playbook</h2>
              <p>See our architecture blueprint, CI/CD gates, and continuous support SLA.</p>
            </div>
            <div className="cta-banner-actions">
              <a
                href="/whitepapers/discovery-poc-delivery-playbook"
                className="button button-primary"
                onClick={(e) => go(e, '/whitepapers/discovery-poc-delivery-playbook')}
              >
                Read Whitepaper →
              </a>
              <a href="/contact" className="button button-outline" onClick={(e) => go(e, '/contact')}>
                Start Your Brief
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function StaffingPage({ navigate }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const roles = [
    { code: 'CA', title: 'Cloud Architects (AWS / Azure / GCP)', desc: 'Landing zones, multi-region HA, Terraform IaC & migration leads.' },
    { code: 'DO', title: 'DevOps & SRE Specialists', desc: 'CI/CD automation, Docker/Kubernetes, zero-downtime release pipelines.' },
    { code: 'FO', title: 'FinOps Analysts & Cloud Economists', desc: 'Bill teardowns, Savings Plans, right-sizing & unit-cost visibility.' },
    { code: 'AS', title: 'Cloud & Application Security Engineers', desc: 'IAM least privilege, OWASP remediation, WAF & SOC 2 readiness.' },
    { code: 'FS', title: 'Senior Full-Stack & Mobile Engineers', desc: 'React, TypeScript, Node.js, React Native, Flutter & WebGL.' },
    { code: 'TL', title: 'Principal Technical Leads', desc: 'Architecture reviews, pod velocity coaching & technical due diligence.' },
  ];

  return (
    <div className="page-inner">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <span>/</span>
            <span>Technical Staffing</span>
          </div>
          <span className="kicker">All Career Levels &amp; Disciplines</span>
          <h1>Right-fit engineering talent for every stage.</h1>
          <p className="page-lead">Mid-level builders, Senior Specialists, Tech Leads &amp; Principal Architects across Cloud, DevOps, FinOps, Security, Data &amp; Full-Stack.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="capability-grid">
            {roles.map((r, i) => (
              <article className="capability-card" key={r.code}>
                <div className={`avatar-badge av-${(i % 4) + 1}`}>{r.code}</div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <div className="card-footer-row">
                  <small>Short-term · Retainer · Pod</small>
                  <a href="/contact" onClick={(e) => go(e, '/contact')}>
                    Request profile →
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
