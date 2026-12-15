import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'teknocratz_cookie_consent_v1';

export function readCookieConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function CookieConsent({ navigate, forceOpen, onCloseModal }) {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = readCookieConsent();
    if (!saved) {
      setVisible(true);
    } else {
      setAnalytics(!!saved.analytics);
      setMarketing(!!saved.marketing);
    }
  }, []);

  useEffect(() => {
    if (forceOpen) {
      const saved = readCookieConsent();
      setAnalytics(!!saved?.analytics);
      setMarketing(!!saved?.marketing);
      setShowPrefs(true);
      setVisible(true);
    }
  }, [forceOpen]);

  const save = (nextAnalytics, nextMarketing) => {
    const payload = {
      necessary: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setShowPrefs(false);
    setVisible(false);
    if (onCloseModal) onCloseModal();
  };

  if (!visible) return null;

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and Privacy Preferences"
    >
      <div className="cookie-inner">
        <div className="cookie-copy">
          <strong>We respect your privacy</strong>
          <p>
            We use strictly necessary storage for theme and site functionality. Optional analytics
            cookies stay off unless you choose to enable them.{' '}
            <a
              href="/privacy-policy"
              className="inline-link"
              onClick={(e) => {
                e.preventDefault();
                navigate('/privacy-policy');
              }}
            >
              Privacy &amp; Cookie Policy
            </a>
          </p>
        </div>

        {showPrefs && (
          <div className="cookie-prefs-grid">
            <label className="cookie-pref-row">
              <div>
                <strong>Strictly Necessary</strong>
                <small>Theme preference, navigation &amp; security. Always active.</small>
              </div>
              <input type="checkbox" checked disabled />
            </label>

            <label className="cookie-pref-row">
              <div>
                <strong>Analytics &amp; Performance</strong>
                <small>Aggregated page metrics to improve site usability.</small>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
            </label>

            <label className="cookie-pref-row">
              <div>
                <strong>Marketing &amp; Attribution</strong>
                <small>Measures campaign effectiveness. Disabled by default.</small>
              </div>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
              />
            </label>
          </div>
        )}

        <div className="cookie-actions">
          <button
            type="button"
            className="button button-outline button-sm"
            onClick={() => save(false, false)}
          >
            Reject Non-Essential
          </button>
          {showPrefs ? (
            <button
              type="button"
              className="button button-primary button-sm"
              onClick={() => save(analytics, marketing)}
            >
              Save Preferences
            </button>
          ) : (
            <button
              type="button"
              className="button button-outline button-sm"
              onClick={() => setShowPrefs(true)}
            >
              Customize
            </button>
          )}
          <button
            type="button"
            className="button button-primary button-sm"
            onClick={() => save(true, true)}
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
