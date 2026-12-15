import React, { useCallback, useEffect, useState } from 'react';
import './App.css';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { HomePage } from './pages/HomePage';
import {
  RapidDeliveryPage,
  ServiceDetailPage,
  ServicesOverviewPage,
  StaffingPage,
} from './pages/ServicesPages';
import {
  ArticleDetailPage,
  ArticlesPage,
  ClientsPage,
  WhitepaperDetailPage,
  WhitepapersPage,
} from './pages/ClientsAndInsightsPages';
import { AboutPage, ContactPage, PrivacyPolicyPage, SitemapPage } from './pages/CompanyPages';
import { ARTICLES, SERVICES, WHITEPAPERS } from './data/siteData';

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function getPageMeta(path) {
  if (path === '/') {
    return {
      title: 'Teknocratz | Digital Engineering, Cloud, FinOps, Security & Technical Staffing',
      desc: 'Teknocratz delivers 1-week Discovery & PoC, production web and mobile software, Cloud & DevOps, FinOps, Security & vetted technical pods with continuous support.',
    };
  }
  if (path === '/services') {
    return {
      title: 'Services — Web, Mobile, Cloud, DevOps, FinOps, Security & Staffing | Teknocratz',
      desc: 'Explore Teknocratz’s six specialized engineering practices across Build, Operate, and Grow.',
    };
  }
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const svc = SERVICES.find((s) => s.slug === slug);
    if (svc) {
      return { title: `${svc.title} | Teknocratz Services`, desc: svc.shortDesc };
    }
  }
  if (path === '/rapid-delivery') {
    return {
      title: '1-Week Discovery & PoC Delivery Model | Teknocratz',
      desc: 'Validate architecture with a working PoC in one week and scale with continuous engineering support.',
    };
  }
  if (path === '/staffing') {
    return {
      title: 'Technical Staffing & Embedded Engineering Pods | Teknocratz',
      desc: 'Engineers across all career levels — from hands-on developers to Principal Architects — across Cloud, DevOps, FinOps, Security & Full-Stack.',
    };
  }
  if (path === '/clients') {
    return {
      title: 'Clientele & Case Studies | Teknocratz',
      desc: 'Verified software delivery, Cloud, and FinOps outcomes across HealthTech, FinTech, Cloud SaaS, and Mobility.',
    };
  }
  if (path === '/articles') {
    return {
      title: 'Engineering Articles & Technical Blog | Teknocratz',
      desc: 'Field notes on 1-week Discovery & PoC, AWS FinOps, zero-downtime CI/CD, security, and mobile performance.',
    };
  }
  if (path.startsWith('/articles/')) {
    const slug = path.replace('/articles/', '');
    const art = ARTICLES.find((a) => a.slug === slug);
    if (art) {
      return { title: `${art.title} | Teknocratz Articles`, desc: art.excerpt };
    }
  }
  if (path === '/whitepapers') {
    return {
      title: 'Technical Whitepapers & Playbooks | Teknocratz',
      desc: 'Download executive playbooks on 1-week Discovery & PoC, AWS FinOps governance, cloud security, and technical pods.',
    };
  }
  if (path.startsWith('/whitepapers/')) {
    const slug = path.replace('/whitepapers/', '');
    const wp = WHITEPAPERS.find((w) => w.slug === slug);
    if (wp) {
      return { title: `${wp.title} | Teknocratz Whitepaper`, desc: wp.subtitle };
    }
  }
  if (path === '/about') {
    return {
      title: 'About Teknocratz | Practical Engineering Built for Momentum',
      desc: 'Learn how Teknocratz eliminates agency lag and hiring delays with rapid pods and 6-month support.',
    };
  }
  if (path === '/contact') {
    return {
      title: 'Start a Project — Contact Teknocratz (crm@teknocratz.com)',
      desc: 'Submit your project brief or email crm@teknocratz.com to talk directly with a principal architect.',
    };
  }
  if (path === '/privacy-policy') {
    return {
      title: 'Privacy & Cookie Policy (GDPR) | Teknocratz',
      desc: 'Teknocratz GDPR privacy notice, cookie preferences, sub-processors, and Data Subject Rights.',
    };
  }
  if (path === '/sitemap') {
    return {
      title: 'Sitemap — All Pages | Teknocratz',
      desc: 'Complete directory of Services, Clients, Engineering Articles, Whitepapers, and Company pages on teknocratz.com.',
    };
  }
  return {
    title: 'Teknocratz | Rapid Software Delivery & Cloud Engineering',
    desc: 'Build it. Run it. Scale it. Software delivered in days, backed for 6 months.',
  };
}

function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('teknocratz_theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('teknocratz_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onPop = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const meta = getPageMeta(path);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.desc);
  }, [path]);

  const navigate = useCallback((targetPath) => {
    const next = normalizePath(targetPath);
    if (next !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', next);
    }
    setPath(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    if (path === '/') return <HomePage navigate={navigate} />;
    if (path === '/services') return <ServicesOverviewPage navigate={navigate} />;
    if (path.startsWith('/services/')) {
      return <ServiceDetailPage slug={path.replace('/services/', '')} navigate={navigate} />;
    }
    if (path === '/rapid-delivery') return <RapidDeliveryPage navigate={navigate} />;
    if (path === '/staffing') return <StaffingPage navigate={navigate} />;
    if (path === '/clients') return <ClientsPage navigate={navigate} />;
    if (path === '/articles') return <ArticlesPage navigate={navigate} />;
    if (path.startsWith('/articles/')) {
      return <ArticleDetailPage slug={path.replace('/articles/', '')} navigate={navigate} />;
    }
    if (path === '/whitepapers') return <WhitepapersPage navigate={navigate} />;
    if (path.startsWith('/whitepapers/')) {
      return <WhitepaperDetailPage slug={path.replace('/whitepapers/', '')} navigate={navigate} />;
    }
    if (path === '/about') return <AboutPage navigate={navigate} />;
    if (path === '/contact') return <ContactPage navigate={navigate} />;
    if (path === '/privacy-policy') {
      return (
        <PrivacyPolicyPage
          navigate={navigate}
          onOpenCookiePrefs={() => setCookieModalOpen(true)}
        />
      );
    }
    if (path === '/sitemap') return <SitemapPage navigate={navigate} />;
    return <HomePage navigate={navigate} />;
  };

  return (
    <div className="app-shell">
      <Navbar
        currentPath={path}
        navigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />
      <main className="main-content">{renderPage()}</main>
      <Footer
        navigate={navigate}
        theme={theme}
        onOpenCookiePrefs={() => setCookieModalOpen(true)}
      />
      <CookieConsent
        navigate={navigate}
        forceOpen={cookieModalOpen}
        onCloseModal={() => setCookieModalOpen(false)}
      />
    </div>
  );
}

export default App;
