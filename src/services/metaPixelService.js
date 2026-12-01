// Meta Pixel Service for Lớp Vẽ Số Không (mythuatsokhong.com)
// Ad Account: Linh Đo (1013011330063549)
// Dataset / Pixel Name: Pixel - Lớp Vẽ Số Không

export const META_PIXEL_ID = '1035921292884429';

function safeFbq(...args) {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq(...args);
    }
  } catch (err) {
    // Never let ad-blocker or tracking errors interrupt user flow
    console.debug('[Meta Pixel] Skipped event:', err);
  }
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
