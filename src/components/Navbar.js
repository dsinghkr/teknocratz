import React, { useEffect, useRef, useState } from 'react';
import markLight from '../assets/mark-light.png';
import markDark from '../assets/mark-dark.png';
import { ARTICLES, BRAND, CASE_STUDIES, SERVICES, WHITEPAPERS } from '../data/siteData';

export function Navbar({ currentPath, navigate, theme, onToggleTheme }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState('services');
  const headerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const openMega = (name) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(name);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
      closeTimerRef.current = null;
    }, 160);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const buildServices = SERVICES.filter((s) => s.pillar === 'Build');
  const operateServices = SERVICES.filter((s) => s.pillar === 'Operate');
  const growServices = SERVICES.filter((s) => s.pillar === 'Grow');

  const isActive = (prefix) =>
    prefix === '/' ? currentPath === '/' : currentPath === prefix || currentPath.startsWith(`${prefix}/`);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container header-inner">
        <a
          className="brand"
          href="/"
          onClick={(e) => go(e, '/')}
          aria-label="Teknocratz Home"
        >
          <img
            src={theme === 'dark' ? markDark : markLight}
            alt="Teknocratz"
            className="brand-logo-img"
          />
          <span className="brand-wordmark">teknocratz</span>
        </a>

        {/* Desktop Elaborate Mega-Menu Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <div
            className={`nav-item has-mega ${openMenu === 'services' ? 'open' : ''}`}
            onMouseEnter={() => openMega('services')}
            onMouseLeave={scheduleCloseMega}
          >
            <button
              type="button"
              className={`nav-trigger ${isActive('/services') || isActive('/rapid-delivery') ? 'active' : ''}`}
              aria-expanded={openMenu === 'services'}
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
            >
              <span>Services</span>
              <span className="chev">▾</span>
            </button>

            {openMenu === 'services' && (
              <div className="mega-panel mega-services" role="region" aria-label="Services Menu">
                <div className="mega-grid-4">
                  <div className="mega-col">
                    <div className="mega-col-title">
                      <span className="dot coral" /> Build
                    </div>
                    {buildServices.map((s) => (
                      <a
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="mega-link"
                        onClick={(e) => go(e, `/services/${s.slug}`)}
                      >
                        <span className={`mega-icon ${s.accent}`}>{s.icon}</span>
                        <div>
                          <strong>{s.title}</strong>
                          <small>{s.shortDesc}</small>
                        </div>
                      </a>
                    ))}
                    <a
                      href="/rapid-delivery"
                      className="mega-link"
                      onClick={(e) => go(e, '/rapid-delivery')}
                    >
                      <span className="mega-icon coral">⚡</span>
                      <div>
                        <strong>1-Week Discovery &amp; PoC</strong>
                        <small>Architecture validation &amp; continuous support.</small>
                      </div>
                    </a>
                  </div>

                  <div className="mega-col">
                    <div className="mega-col-title">
                      <span className="dot green" /> Operate
                    </div>
                    {operateServices.map((s) => (
                      <a
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="mega-link"
                        onClick={(e) => go(e, `/services/${s.slug}`)}
                      >
                        <span className={`mega-icon ${s.accent}`}>{s.icon}</span>
                        <div>
                          <strong>{s.title}</strong>
                          <small>{s.shortDesc}</small>
                        </div>
                      </a>
                    ))}
                  </div>

                  <div className="mega-col">
                    <div className="mega-col-title">
                      <span className="dot blue" /> Grow
                    </div>
                    {growServices.map((s) => (
                      <a
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="mega-link"
                        onClick={(e) => go(e, `/services/${s.slug}`)}
                      >
                        <span className={`mega-icon ${s.accent}`}>{s.icon}</span>
                        <div>
                          <strong>{s.title}</strong>
                          <small>{s.shortDesc}</small>
                        </div>
                      </a>
                    ))}
                    <a
                      href="/staffing"
                      className="mega-link"
                      onClick={(e) => go(e, '/staffing')}
                    >
                      <span className="mega-icon gold">★</span>
                      <div>
                        <strong>Dedicated Engineering Pods</strong>
                        <small>Talent across all career levels &amp; core engineering skills.</small>
                      </div>
                    </a>
                  </div>

                  <div className="mega-feature-card">
                    <span className="mega-badge">All Capabilities</span>
                    <h4>One partner from prototype to hardened scale.</h4>
                    <p>Explore our complete 6-practice engineering catalog and SLA benchmarks.</p>
                    <a
                      href="/services"
                      className="button button-primary button-sm"
                      onClick={(e) => go(e, '/services')}
                    >
                      View all services →
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            className={`nav-item has-mega ${openMenu === 'clients' ? 'open' : ''}`}
            onMouseEnter={() => openMega('clients')}
            onMouseLeave={scheduleCloseMega}
          >
            <button
              type="button"
              className={`nav-trigger ${isActive('/clients') ? 'active' : ''}`}
              aria-expanded={openMenu === 'clients'}
              onClick={() => setOpenMenu(openMenu === 'clients' ? null : 'clients')}
            >
              <span>Clientele</span>
              <span className="chev">▾</span>
            </button>

            {openMenu === 'clients' && (
              <div className="mega-panel mega-compact" role="region" aria-label="Clients Menu">
                <div className="mega-grid-2">
                  <div className="mega-col">
                    <div className="mega-col-title">
                      <span className="dot blue" /> Featured Case Studies
                    </div>
                    {CASE_STUDIES.slice(0, 4).map((cs) => (
                      <a
                        key={cs.id}
                        href="/clients"
                        className="mega-link"
                        onClick={(e) => go(e, '/clients')}
                      >
                        <span className={`mega-icon ${cs.accent}`}>↗</span>
                        <div>
                          <strong>{cs.client}</strong>
                          <small>{cs.industry} · {cs.metrics[0].value} {cs.metrics[0].label}</small>
                        </div>
                      </a>
                    ))}
                  </div>

                  <div className="mega-feature-card">
                    <span className="mega-badge">Proven Outcomes</span>
                    <h4>HealthTech, FinTech, Cloud SaaS &amp; Mobility</h4>
                    <p>See measurable speed, uptime, and 38%+ AWS FinOps savings delivered for real teams.</p>
                    <a
                      href="/clients"
                      className="button button-primary button-sm"
                      onClick={(e) => go(e, '/clients')}
                    >
                      Explore Clientele →
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            className={`nav-item has-mega ${openMenu === 'insights' ? 'open' : ''}`}
            onMouseEnter={() => openMega('insights')}
            onMouseLeave={scheduleCloseMega}
          >
            <button
              type="button"
              className={`nav-trigger ${isActive('/articles') || isActive('/whitepapers') ? 'active' : ''}`}
              aria-expanded={openMenu === 'insights'}
              onClick={() => setOpenMenu(openMenu === 'insights' ? null : 'insights')}
            >
              <span>Insights</span>
              <span className="chev">▾</span>
            </button>

            {openMenu === 'insights' && (
              <div className="mega-panel mega-insights" role="region" aria-label="Insights Menu">
                <div className="mega-grid-3">
                  <div className="mega-col">
                    <div className="mega-col-title">
                      <span className="dot coral" /> Engineering Articles
                    </div>
                    {ARTICLES.slice(0, 3).map((art) => (
                      <a
                        key={art.slug}
                        href={`/articles/${art.slug}`}
                        className="mega-link"
                        onClick={(e) => go(e, `/articles/${art.slug}`)}
                      >
                        <span className={`mega-icon ${art.accent}`}>✎</span>
                        <div>
                          <strong>{art.title}</strong>
                          <small>{art.category} · {art.readTime}</small>
                        </div>
                      </a>
                    ))}
                    <a href="/articles" className="mega-all-link" onClick={(e) => go(e, '/articles')}>
                      Browse all {ARTICLES.length} articles →
                    </a>
                  </div>

                  <div className="mega-col">
                    <div className="mega-col-title">
                      <span className="dot gold" /> Technical Whitepapers
                    </div>
                    {WHITEPAPERS.slice(0, 3).map((wp) => (
                      <a
                        key={wp.slug}
                        href={`/whitepapers/${wp.slug}`}
                        className="mega-link"
                        onClick={(e) => go(e, `/whitepapers/${wp.slug}`)}
                      >
                        <span className={`mega-icon ${wp.accent}`}>▤</span>
                        <div>
                          <strong>{wp.title}</strong>
                          <small>{wp.pages}</small>
                        </div>
                      </a>
                    ))}
                    <a href="/whitepapers" className="mega-all-link" onClick={(e) => go(e, '/whitepapers')}>
                      Browse all {WHITEPAPERS.length} whitepapers →
                    </a>
                  </div>

                  <div className="mega-feature-card">
                    <span className="mega-badge">Research &amp; Playbooks</span>
                    <h4>Practical engineering knowledge—zero fluff.</h4>
                    <p>Read or export our 1-Week Discovery &amp; PoC Playbook, AWS FinOps Framework, and Cloud Security blueprints.</p>
                    <a
                      href="/whitepapers"
                      className="button button-primary button-sm"
                      onClick={(e) => go(e, '/whitepapers')}
                    >
                      Open Whitepaper Library →
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/staffing"
            className={`nav-link ${isActive('/staffing') ? 'active' : ''}`}
            onClick={(e) => go(e, '/staffing')}
          >
            Staffing
          </a>

          <div
            className={`nav-item has-mega ${openMenu === 'company' ? 'open' : ''}`}
            onMouseEnter={() => openMega('company')}
            onMouseLeave={scheduleCloseMega}
          >
            <button
              type="button"
              className={`nav-trigger ${isActive('/about') || isActive('/sitemap') ? 'active' : ''}`}
              aria-expanded={openMenu === 'company'}
              onClick={() => setOpenMenu(openMenu === 'company' ? null : 'company')}
            >
              <span>Company</span>
              <span className="chev">▾</span>
            </button>

            {openMenu === 'company' && (
              <div className="mega-panel mega-narrow" role="region" aria-label="Company Menu">
                <a href="/about" className="mega-link" onClick={(e) => go(e, '/about')}>
                  <span className="mega-icon green">◈</span>
                  <div>
                    <strong>About Teknocratz</strong>
                    <small>Our delivery culture, engineering standards &amp; mission.</small>
                  </div>
                </a>
                <a href="/rapid-delivery" className="mega-link" onClick={(e) => go(e, '/rapid-delivery')}>
                  <span className="mega-icon coral">⚡</span>
                  <div>
                    <strong>Discovery &amp; PoC Model</strong>
                    <small>1-week Discovery &amp; PoC + continuous support.</small>
                  </div>
                </a>
                <a href="/sitemap" className="mega-link" onClick={(e) => go(e, '/sitemap')}>
                  <span className="mega-icon blue">☰</span>
                  <div>
                    <strong>Visual Sitemap</strong>
                    <small>Browse every page, service, article &amp; whitepaper.</small>
                  </div>
                </a>
                <a href="/contact" className="mega-link" onClick={(e) => go(e, '/contact')}>
                  <span className="mega-icon gold">@</span>
                  <div>
                    <strong>Contact ({BRAND.email})</strong>
                    <small>Send a brief or book a 45-min architecture scope.</small>
                  </div>
                </a>
              </div>
            )}
          </div>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <span>{theme === 'dark' ? '☀' : '☾'}</span>
            <span className="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <a
            href="/contact"
            className="nav-cta"
            onClick={(e) => go(e, '/contact')}
          >
            Start a project <span>↗</span>
          </a>

          <button
            type="button"
            className={`menu-button ${mobileOpen ? 'is-open' : ''}`}
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Elaborate Accordion Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-drawer-inner">
            <div className="mobile-group">
              <button
                type="button"
                className="mobile-group-btn"
                onClick={() => setMobileSection(mobileSection === 'services' ? '' : 'services')}
              >
                <span>Services ({SERVICES.length})</span>
                <span>{mobileSection === 'services' ? '−' : '+'}</span>
              </button>
              {mobileSection === 'services' && (
                <div className="mobile-sublinks">
                  <a href="/services" onClick={(e) => go(e, '/services')}>All Services Overview</a>
                  <a href="/rapid-delivery" onClick={(e) => go(e, '/rapid-delivery')}>1-Week Discovery &amp; PoC</a>
                  {SERVICES.map((s) => (
                    <a key={s.slug} href={`/services/${s.slug}`} onClick={(e) => go(e, `/services/${s.slug}`)}>
                      {s.pillar} · {s.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="mobile-group">
              <button
                type="button"
                className="mobile-group-btn"
                onClick={() => setMobileSection(mobileSection === 'insights' ? '' : 'insights')}
              >
                <span>Insights: Articles &amp; Whitepapers</span>
                <span>{mobileSection === 'insights' ? '−' : '+'}</span>
              </button>
              {mobileSection === 'insights' && (
                <div className="mobile-sublinks">
                  <a href="/articles" onClick={(e) => go(e, '/articles')}>Engineering Articles ({ARTICLES.length})</a>
                  <a href="/whitepapers" onClick={(e) => go(e, '/whitepapers')}>Technical Whitepapers ({WHITEPAPERS.length})</a>
                </div>
              )}
            </div>

            <a className="mobile-direct-link" href="/clients" onClick={(e) => go(e, '/clients')}>Clientele &amp; Case Studies</a>
            <a className="mobile-direct-link" href="/staffing" onClick={(e) => go(e, '/staffing')}>Technical Staffing</a>
            <a className="mobile-direct-link" href="/about" onClick={(e) => go(e, '/about')}>About Teknocratz</a>
            <a className="mobile-direct-link" href="/sitemap" onClick={(e) => go(e, '/sitemap')}>Full Sitemap</a>

            <div className="mobile-drawer-cta">
              <a href="/contact" className="button button-primary" onClick={(e) => go(e, '/contact')}>
                Start a Project →
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
