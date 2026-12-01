// Server-Side Lead Sync & Telegram Notification Service for LỚP VẼ SỐ KHÔNG
// Routes through Cloudflare Worker /api/public/trial-lead (writes to D1 CRM `trial_leads` + sends Telegram server-side without exposing tokens in client JS)

const PUBLIC_TRIAL_LEAD_API_URL = 'https://lopvesokhong-api.lau-treo-xom-lao.workers.dev/api/public/trial-lead';

const recentSentLeads = new Map();

export async function sendLeadToTelegram(leadData = {}) {
  try {
    const { name, phone, course, need, branch, age, childAge, preferredTime, preferredSchedule, source, note, rawNote } = leadData;

    if (!phone || String(phone).trim().length < 8) {
      return false;
    }

    const cleanPhone = String(phone).replace(/[\s.-]/g, '');
    const now = Date.now();
    const lastSentTime = recentSentLeads.get(cleanPhone);
    if (lastSentTime && now - lastSentTime < 5 * 60 * 1000) {
      return false;
    }
    recentSentLeads.set(cleanPhone, now);

    const response = await fetch(PUBLIC_TRIAL_LEAD_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name || '',
        phone: cleanPhone,
        age: age || childAge || need || course || '',
        need: need || course || '',
        branch: branch || '',
        preferredTime: preferredTime || preferredSchedule || '',
        source: source || 'Website Lớp Vẽ Số Không',
        note: note || rawNote || '',
      }),
      keepalive: true,
    });

    if (!response.ok) return false;
    const result = await response.json().catch(() => ({}));
    return Boolean(result.ok);
  } catch (error) {
    console.error('[Lead Sync Service] Lỗi kết nối:', error);
    return false;
  }
}
