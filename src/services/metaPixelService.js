// Meta Pixel & 7-Day Ad Attribution Service for Lớp Vẽ Số Không (mythuatsokhong.com)
// Ad Account: Linh Đo (1013011330063549)
// Dataset / Pixel Name: Pixel - Lớp Vẽ Số Không (1035921292884429)

export const META_PIXEL_ID = '1035921292884429';
const ATTR_STORAGE_KEY = 'lvsk_ads_attribution_v1';
const ATTR_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function safeFbq(...args) {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq(...args);
    }
  } catch (err) {
    console.debug('[Meta Pixel] Skipped event:', err);
  }
}

export function captureAdAttribution() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const params = new URLSearchParams(window.location.search || '');
    const fbclid = params.get('fbclid') || '';
    const gclid = params.get('gclid') || '';
    const utmSource = params.get('utm_source') || '';
    const utmCampaign = params.get('utm_campaign') || '';

    if (fbclid || gclid || utmSource || utmCampaign) {
      const record = {
        fbclid,
        gclid,
        utmSource: utmSource || (fbclid ? 'facebook_ads' : gclid ? 'google_ads' : ''),
        utmCampaign,
        capturedAt: Date.now(),
      };
      window.localStorage.setItem(ATTR_STORAGE_KEY, JSON.stringify(record));
      return record;
    }

    const raw = window.localStorage.getItem(ATTR_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.capturedAt || Date.now() - parsed.capturedAt > ATTR_TTL_MS) {
      window.localStorage.removeItem(ATTR_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

// Capture immediately on module load
if (typeof window !== 'undefined') {
  captureAdAttribution();
}

export function trackMetaPageView() {
  safeFbq('track', 'PageView');
}

export function trackMetaViewContent(params = {}) {
  safeFbq('track', 'ViewContent', params);
}

export function trackMetaLead(params = {}) {
  safeFbq('track', 'Lead', {
    currency: 'VND',
    value: 0,
    ...params,
  });
}
