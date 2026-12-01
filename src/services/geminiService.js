// Server-Side Consultation AI Client for LỚP VẼ SỐ KHÔNG (Mỹ Thuật Số Không)
// Powered by 0₫ Cloudflare Workers AI on lopvesokhong-api (shared brain for Web & Facebook Messenger)

const PUBLIC_CHAT_API_URL = 'https://lopvesokhong-api.lau-treo-xom-lao.workers.dev/api/public/chat';

export async function askConsultationBrain(messages = [], channel = 'web') {
  if (!Array.isArray(messages) || messages.length === 0) return null;

  try {
    const response = await fetch(PUBLIC_CHAT_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channel,
        messages: messages.map((m) => ({
          role: m.role === 'assistant' || m.role === 'model' || m.sender === 'bot' ? 'assistant' : 'user',
          content: String(m.content || m.text || '').trim(),
        })),
      }),
    });

    if (!response.ok) return null;
    const data = await response.json();
    if (data && data.ok && data.reply && data.reply.trim()) {
      return {
        text: data.reply.trim(),
        quickReplies: Array.isArray(data.quickReplies) ? data.quickReplies : null,
        showLeadCard: Boolean(data.showLeadCard),
        modelUsed: data.modelUsed || 'workers-ai',
      };
    }
  } catch (err) {
    console.warn('[Consultation Brain] Network fallback:', err?.message || err);
  }

  return null;
}

export async function askGemini(messages = []) {
  const res = await askConsultationBrain(messages, 'web');
  return res ? res.text : null;
}
