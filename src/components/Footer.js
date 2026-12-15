import React, { useState } from 'react';
import markLight from '../assets/mark-light.png';
import markDark from '../assets/mark-dark.png';
import { BRAND, SERVICES } from '../data/siteData';

export function Footer({ navigate, theme, onOpenCookiePrefs }) {
  const [copied, setCopied] = useState(false);

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const getShareUrl = () => {
    if (typeof window === 'undefined') return BRAND.domain;
    const path = window.location.pathname || '/';
    return `${BRAND.domain}${path === '/' ? '' : path}`;
  };

  const shareLinkedIn = () => {
    const url = encodeURIComponent(getShareUrl());
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener,noreferrer');
  };

  const shareX = () => {
    const url = encodeURIComponent(getShareUrl());
    const text = encodeURIComponent(`${document.title} — Teknocratz`);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`${document.title} — ${getShareUrl()}`);
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="/" className="footer-brand-lockup" onClick={(e) => go(e, '/')} aria-label="Teknocratz Home">
            <img
              src={theme === 'dark' ? markDark : markLight}
              alt="Teknocratz"
              className="footer-logo-img"
            />
            <span className="footer-wordmark">teknocratz</span>
          </a>
          <p>Built fast. Backed by support.</p>
          <a className="footer-email" href={`mailto:${BRAND.email}`}>
            {BRAND.email}
          </a>
          <p className="footer-address">
            Greater Noida, Uttar Pradesh, India · GSTIN {BRAND.gstin}
          </p>

          {/* Circular Social Share Icons */}
          <div className="social-circle-row" aria-label="Share Teknocratz">
            <button type="button" className="social-circle-btn" onClick={shareLinkedIn} title="Share on LinkedIn" aria-label="Share on LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22C14.43 8.22 13.5 9.21 13.04 9.93V8.5H9.67C9.72 9.48 9.67 19.5 9.67 19.5H13.04V13.36C13.04 13.03 13.07 12.7 13.17 12.46C13.43 11.8 14.03 11.12 15.04 11.12C16.36 11.12 17.07 12.13 17.07 13.61V19.5H20.44V13.02Z"/></svg>
            </button>
            <button type="button" className="social-circle-btn" onClick={shareX} title="Share on X" aria-label="Share on X">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </button>
            <button type="button" className="social-circle-btn" onClick={shareWhatsApp} title="Share on WhatsApp" aria-label="Share on WhatsApp">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.03c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.42-.13-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39.01.56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.4z"/></svg>
            </button>
            <button type="button" className="social-circle-btn" onClick={copyLink} title={copied ? 'Link Copied' : 'Copy Link'} aria-label="Copy Link">
              {copied ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7"/></svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              )}
            </button>
          </div>

          {/* Audit-Safe Circular Compliance Medallions */}
          <div className="seal-row" aria-label="Security and Compliance Readiness">
            <a href="/privacy-policy" className="seal-medallion seal-green" onClick={(e) => go(e, '/privacy-policy')} title="GDPR Aligned Privacy & Cookie Controls">
              <span className="seal-top">PRIVACY</span>
              <strong>GDPR</strong>
              <span className="seal-bot">ALIGNED</span>
            </a>
            <a href="/services/security" className="seal-medallion seal-blue" onClick={(e) => go(e, '/services/security')} title="HIPAA-Ready Cloud & App Architecture">
              <span className="seal-top">HEALTH</span>
              <strong>HIPAA</strong>
              <span className="seal-bot">READY</span>
            </a>
            <a href="/services/security" className="seal-medallion seal-indigo" onClick={(e) => go(e, '/services/security')} title="ISO 27001 Aligned Security Controls">
              <span className="seal-top">ISO</span>
              <strong>27001</strong>
              <span className="seal-bot">ALIGNED</span>
            </a>
            <a href="/services/security" className="seal-medallion seal-gold" onClick={(e) => go(e, '/services/security')} title="SOC 2 Ready Engineering Practices">
              <span className="seal-top">TRUST</span>
              <strong>SOC 2</strong>
              <span className="seal-bot">READY</span>
            </a>
          </div>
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
          <strong>Company &amp; Legal</strong>
          <a href="/about" onClick={(e) => go(e, '/about')}>About Teknocratz</a>
          <a href="/contact" onClick={(e) => go(e, '/contact')}>Start a Project</a>
          <a href="/privacy-policy" onClick={(e) => go(e, '/privacy-policy')}>Privacy &amp; Cookie Policy</a>
          <a href="/sitemap" onClick={(e) => go(e, '/sitemap')}>Visual Sitemap</a>
          <a href="/sitemap.xml" target="_blank" rel="noreferrer">XML Sitemap</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Teknocratz. Built for what’s next.</span>
        <div className="footer-bottom-links">
          <a href="/privacy-policy" onClick={(e) => go(e, '/privacy-policy')}>Privacy</a>
          <span>·</span>
          <button type="button" className="back-to-top" onClick={onOpenCookiePrefs}>
            Cookie Settings
          </button>
          <span>·</span>
          <a href="/sitemap" onClick={(e) => go(e, '/sitemap')}>Sitemap</a>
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
