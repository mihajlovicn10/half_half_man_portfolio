import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  getConsent,
  onConsentChange,
  onOpenConsentSettings,
  setConsent,
} from '../../utils/consent';
import { initGA, revokeAnalyticsConsent } from '../../utils/analytics';
import { isPrerendering } from '../../utils/prerender';

const CookieBanner = () => {
  const { t } = useTranslation();
  const [consent, setConsentState] = useState(() => getConsent());
  const [isExpanded, setIsExpanded] = useState(false);
  const [isReopened, setIsReopened] = useState(false);
  // Render only after mount so prerendered HTML never contains the banner and
  // hydration matches; returning visitors who already chose never see a flash.
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  useEffect(
    () =>
      onConsentChange((next) => {
        setConsentState(next);
        setIsReopened(false);
      }),
    []
  );

  useEffect(
    () =>
      onOpenConsentSettings(() => {
        setIsReopened(true);
        setIsExpanded(true);
      }),
    []
  );

  // Side effects after consent.
  useEffect(() => {
    if (!consent?.decided) return;
    if (consent.analytics) {
      initGA();
    } else {
      revokeAnalyticsConsent();
    }
  }, [consent?.decided, consent?.analytics]);

  const model = useMemo(
    () => ({
      analytics: Boolean(consent?.analytics),
    }),
    [consent?.analytics]
  );

  const [draft, setDraft] = useState(model);
  useEffect(() => setDraft(model), [model]);

  if (!isMounted || isPrerendering()) return null;
  if (consent?.decided && !isReopened) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60]">
      <div className="mx-auto max-w-4xl px-4 pb-4">
        <div className="rounded-2xl border border-white/10 bg-slate-950 text-white shadow-2xl">
          <div className="p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-base font-semibold">{t('cookies.title')}</h2>
                <p className="mt-1 text-sm text-white/80">
                  {t('cookies.intro')}
                </p>
                <p className="mt-2 text-xs text-white/70">
                  {t('cookies.readMore')}{' '}
                  <Link to="/privacy-policy" className="underline hover:text-white">{t('cookies.privacyPolicy')}</Link>.
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10"
                  onClick={() => setIsExpanded((v) => !v)}
                >
                  {isExpanded ? t('cookies.hideOptions') : t('cookies.customize')}
                </button>
                {/* Reject and Accept get equal visual weight (EDPB guidance on consent banners). */}
                <button
                  type="button"
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-white/90"
                  onClick={() => setConsent({ analytics: false })}
                >
                  {t('cookies.rejectNonEssential')}
                </button>
                <button
                  type="button"
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-white/90"
                  onClick={() => setConsent({ analytics: true })}
                >
                  {t('cookies.acceptAll')}
                </button>
              </div>
            </div>

            {isExpanded && (
              <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <p className="text-sm font-semibold">{t('cookies.necessary')}</p>
                    <p className="text-xs text-white/70">{t('cookies.necessaryDescription')}</p>
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-3">
                    <label className="flex items-start justify-between gap-3 rounded-lg border border-white/10 bg-black/20 p-3">
                      <div>
                        <div className="text-sm font-semibold">{t('cookies.analytics')}</div>
                        <div className="text-xs text-white/70">{t('cookies.analyticsDescription')}</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={draft.analytics}
                        onChange={(e) => setDraft((d) => ({ ...d, analytics: e.target.checked }))}
                        className="mt-1 h-4 w-4 accent-primary"
                        aria-label={t('cookies.enableAnalytics')}
                      />
                    </label>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-white/90"
                        onClick={() => setConsent({ analytics: draft.analytics })}
                      >
                        {t('cookies.savePreferences')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
