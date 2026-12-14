import React from 'react';
import logoLight from '../assets/logo-light.jpg';
import logoDark from '../assets/logo-dark.jpg';
import { BRAND, SERVICES } from '../data/siteData';

export function Footer({ navigate, theme }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="/" onClick={(e) => go(e, '/')} aria-label="Teknocratz Home">
            <img
              src={theme === 'dark' ? logoDark : logoLight}
              alt="Teknocratz"
              className="footer-logo-img"
            />
          </a>
          <p>Rapid software delivery · Cloud, FinOps, Security &amp; Pods.</p>
          <a className="footer-email" href={`mailto:${BRAND.email}`}>
            {BRAND.email}
          </a>
        </div>

        <div className="footer-col">
          <strong>Build &amp; Deliver</strong>
          <a href="/rapid-delivery" onClick={(e) => go(e, '/rapid-delivery')}>1-Week Discovery &amp; PoC</a>
          <a href="/services/web-platforms" onClick={(e) => go(e, '/services/web-platforms')}>Web Platforms &amp; SaaS</a>
          <a href="/services/mobile-apps" onClick={(e) => go(e, '/services/mobile-apps')}>Mobile Applications</a>
          <a href="/services" onClick={(e) => go(e, '/services')}>All Services ({SERVICES.length})</a>
        </div>

        <div className="footer-col">
          <strong>Operate &amp; Grow</strong>
          <a href="/services/cloud-devops" onClick={(e) => go(e, '/services/cloud-devops')}>Cloud &amp; DevOps</a>
          <a href="/services/finops" onClick={(e) => go(e, '/services/finops')}>Cloud FinOps</a>
          <a href="/services/security" onClick={(e) => go(e, '/services/security')}>Cloud &amp; App Security</a>
          <a href="/staffing" onClick={(e) => go(e, '/staffing')}>Technical Staffing &amp; Pods</a>
        </div>

        <div className="footer-col">
          <strong>Clientele &amp; Insights</strong>
          <a href="/clients" onClick={(e) => go(e, '/clients')}>Clientele &amp; Case Studies</a>
          <a href="/articles" onClick={(e) => go(e, '/articles')}>Engineering Articles</a>
          <a href="/whitepapers" onClick={(e) => go(e, '/whitepapers')}>Technical Whitepapers</a>
          <a href="/whitepapers/discovery-poc-delivery-playbook" onClick={(e) => go(e, '/whitepapers/discovery-poc-delivery-playbook')}>
            Discovery &amp; PoC Playbook
          </a>
        </div>

        <div className="footer-col">
          <strong>Company &amp; Directory</strong>
          <a href="/about" onClick={(e) => go(e, '/about')}>About Teknocratz</a>
          <a href="/contact" onClick={(e) => go(e, '/contact')}>Start a Project</a>
          <a href="/sitemap" onClick={(e) => go(e, '/sitemap')}>Visual Sitemap</a>
          <a href="/sitemap.xml" target="_blank" rel="noreferrer">XML Sitemap</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Teknocratz. Built for what’s next.</span>
        <div className="footer-bottom-links">
          <a href="/sitemap" onClick={(e) => go(e, '/sitemap')}>Sitemap</a>
          <span>·</span>
          <a href="/contact" onClick={(e) => go(e, '/contact')}>Contact</a>
          <span>·</span>
          <button
            type="button"
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
