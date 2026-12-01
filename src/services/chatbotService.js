// Smart Consultation Service for "LỚP VẼ SỐ KHÔNG" (Mỹ Thuật Số Không)
// Chưng cất từ 35+ hội thoại Messenger thực chiến T10–T12/2026 & chạy trên 0₫ Cloudflare Workers AI

import {
  STUDIO_BRAND,
  STUDIO_BRANCHES,
  KIDS_LEVELS,
  getBranchShortLabel,
} from '../data/studioData';
import { sendLeadToTelegram } from './telegramService.js';
import { sendLeadToGoogleSheet, formatBranchName } from './googleSheetService.js';
import { askConsultationBrain } from './geminiService.js';

export const STUDIO_KNOWLEDGE = {
  brand: `${STUDIO_BRAND.name} (${STUDIO_BRAND.subName})`,
  tagline: STUDIO_BRAND.tagline,
  manifesto: STUDIO_BRAND.manifesto,
  hotline: STUDIO_BRAND.hotlineDisplay,
  email: STUDIO_BRAND.email,
  facebookUrl: STUDIO_BRAND.facebookUrl,
  branches: STUDIO_BRANCHES,
  kidsCourses: KIDS_LEVELS,
};

export function extractPhoneNumber(text) {
  const cleaned = String(text || '').replace(/[\s.-]/g, '');
  const phoneRegex = /(?:0|84|\+84)(?:3|5|7|8|9)[0-9]{8}\b/;
  const match = cleaned.match(phoneRegex);
  return match ? match[0] : null;
}

export function detectMalformedPhone(text) {
  const cleaned = String(text || '').replace(/[\s.-]/g, '');
  if (extractPhoneNumber(text)) return null;
  // Catch 9-digit or 11-digit typos starting with 03/05/07/08/09 (fixes real staff issue in Messenger)
  const nearMatch = cleaned.match(/\b0(?:3|5|7|8|9)\d{7}\b|\b0(?:3|5|7|8|9)\d{9}\b/);
  return nearMatch ? nearMatch[0] : null;
}

export function getShortBranchName(branchId) {
  return getBranchShortLabel(branchId);
}

export function detectBranch(text) {
  if (!text) return null;
  const t = text.toLowerCase();
  for (const branch of STUDIO_BRANCHES) {
    if (branch.keywords.some((kw) => t.includes(kw))) {
      return branch.id;
    }
  }
  if (t.includes('hải phòng') || t.includes('hai phong')) return 'hp-lechan';
  if (t.includes('hà nội') || t.includes('ha noi')) return 'hn-thanhxuan';
  return null;
}

let memoryPendingLead = null;

export function getPendingLead() {
  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      const data = sessionStorage.getItem('so_khong_pending_lead_v2');
      if (data) return JSON.parse(data);
    } catch (_) {}
  }
  return memoryPendingLead;
}

export function setPendingLead(lead) {
  memoryPendingLead = lead;
  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      if (lead) {
        sessionStorage.setItem('so_khong_pending_lead_v2', JSON.stringify(lead));
      } else {
        sessionStorage.removeItem('so_khong_pending_lead_v2');
      }
    } catch (_) {}
  }
}

export function analyzeCustomerIntent(conversationHistory = [], currentMessage = '') {
  const userOnlyTexts = conversationHistory
    .filter((m) => m && (m.sender === 'user' || m.role === 'user'))
    .map((m) => m.text || m.content || '');

  const userText = [...userOnlyTexts, currentMessage].join(' ').toLowerCase();

  let need = 'Quan tâm đăng ký học thử miễn phí (0đ)';
  let detectedName = '';
  const branch = detectBranch(currentMessage) || detectBranch(userText);

  const namePatterns = [
    /(?:tên\s*(?:bé|con|em|mình|tôi|của\s*mình)?\s*(?:là)?)\s*[:]?\s*([A-Za-zÀ-ỹ\s]+)/i,
    /(?:mình\s*(?:tên\s*là|tên|là))\s*([A-Za-zÀ-ỹ\s]+)/i,
    /(?:bé\s+)\s*([A-Za-zÀ-ỹ\s]{2,20})/i,
  ];
  for (const pattern of namePatterns) {
    const match = currentMessage.match(pattern);
    if (match && match[1]) {
      const raw = match[1].trim();
      const stopWords = ['là', 'ở', 'tại', 'nhé', 'nha', 'ạ', 'sđt', 'phone', 'zalo', 'qua', 'cho', 'với', 'nhá', 'muốn', 'cần', 'hỏi', 'có', 'gửi', 'lấy', 'số', 'sinh', 'tuổi', 'học'];
      const words = raw.split(/\s+/);
      const cleanWords = [];
      for (const w of words) {
        if (stopWords.includes(w.toLowerCase()) || /\d/.test(w)) break;
        cleanWords.push(w);
      }
      if (cleanWords.length > 0 && cleanWords.length <= 4) {
        detectedName = cleanWords.join(' ');
        break;
      }
    }
  }

  if (userText.includes('người lớn') || userText.includes('đi làm') || userText.includes('16+') || userText.includes('mẹ học')) {
    need = 'Lớp Vẽ Người Lớn (16+)';
  } else if (userText.includes('bé') || userText.includes('trẻ em') || userText.includes('con') || userText.includes('cháu') || userText.includes('tuổi')) {
    if (/\b(3|4|5|6)\b/.test(userText)) {
      need = 'Lớp Vẽ Trẻ Em - Nhóm Dưới 7 Tuổi (3,5–6 tuổi)';
    } else if (/\b(7|8|9|10|11)\b/.test(userText)) {
      need = 'Lớp Vẽ Trẻ Em - Cấp 2: Tăng Tốc (7–11 tuổi)';
    } else if (/\b(12|13|14|15)\b/.test(userText)) {
      need = 'Lớp Vẽ Trẻ Em - Cấp 3: Bứt Phá (12–15 tuổi)';
    } else {
      need = 'Lớp Vẽ Trẻ Em (4–15 tuổi)';
    }
  } else if (userText.includes('màu nước') || userText.includes('watercolor')) {
    need = 'Khóa Màu Nước (Watercolor)';
  } else if (userText.includes('acrylic')) {
    need = 'Khóa Acrylic Trên Toan Canvas';
  }

  return { detectedName, need, branch };
}

export function saveLead(leadData) {
  try {
    const newLead = {
      id: `lead_${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...leadData,
      source: leadData.source || 'Chatbot Tư Vấn AI Website',
    };

    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const existing = JSON.parse(localStorage.getItem('so_khong_leads') || '[]');
        existing.unshift(newLead);
        localStorage.setItem('so_khong_leads', JSON.stringify(existing));
      } catch (_) {}
    }

    sendLeadToTelegram(newLead);
    sendLeadToGoogleSheet(newLead);
    return newLead;
  } catch (err) {
    console.error('Error saving lead:', err);
    return null;
  }
}

export function suggestQuickReplies(userMessage, aiReply = '') {
  const combined = (userMessage + ' ' + aiReply).toLowerCase();
  if (combined.includes('học phí') || combined.includes('giá')) {
    return ['⚡ Đặt lịch học thử 0đ (2 tiếng)', '📍 Học phí Hà Nội', '📍 Học phí Hải Phòng', '⏰ Lịch học T3–CN'];
  }
  if (combined.includes('cơ sở') || combined.includes('địa chỉ') || combined.includes('ở đâu')) {
    return STUDIO_BRANCHES.map((b) => b.shortLabel);
  }
  return ['💰 Bảng học phí & Ưu đãi', '⚡ Đặt buổi học thử 0đ (2h)', '👩‍🎨 Sĩ số & Giáo viên', '⏰ Lịch học & Học bù'];
}

function stripVn(str = '') {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export function isLeadCardRelevant(userMessage = '') {
  const normUser = stripVn(userMessage);
  return /\b(dang ky|dat lich|dat buoi|giu cho|xep lich|cho be qua|cho con qua|muon hoc thu|hoc thu tai|hoc thu cs\d|thu 7|chu nhat|chieu mai|sang mai|toi mai)\b/.test(
    normUser
  );
}

export function buildConversationTurns(conversationHistory = [], currentMessage = '') {
  const history = (conversationHistory || [])
    .filter((m) => m && (m.text || m.content))
    .slice(-10)
    .map((m) => ({
      role: m.sender === 'user' || m.role === 'user' ? 'user' : 'assistant',
      content: m.text || m.content,
    }));

  if (
    history.length === 0 ||
    history[history.length - 1].role !== 'user' ||
    history[history.length - 1].content !== currentMessage
  ) {
    history.push({ role: 'user', content: currentMessage });
  }

  return history;
}

export async function generateBotResponse(userMessage, conversationHistory = []) {
  const malformedPhone = detectMalformedPhone(userMessage);
  if (malformedPhone) {
    return {
      text: `Dạ hình như số điện thoại **${malformedPhone}** của mình đang bị thiếu hoặc thừa chữ số (chuẩn 10 số Việt Nam) ạ! 😊\n\nBa mẹ kiểm tra và nhắn lại giúp em **đúng 10 số SĐT/Zalo** để cô giáo gửi xác nhận lịch học thử và nhận xét lộ trình riêng của bé không bị thất lạc nhé ạ!`,
      showLeadCard: false,
      leadCaptured: false,
    };
  }

  const phone = extractPhoneNumber(userMessage);
  const pendingLead = getPendingLead();
  const detectedBranch = detectBranch(userMessage);

  if (pendingLead && detectedBranch) {
    const finalLead = {
      name: pendingLead.name || '',
      phone: pendingLead.phone,
      branch: detectedBranch,
      need: pendingLead.need || 'Quan tâm đăng ký học thử miễn phí (0đ)',
      note: pendingLead.rawNote ? `${pendingLead.rawNote} | Khách chọn cơ sở: ${userMessage}` : `Khách chọn cơ sở: ${userMessage}`,
      source: 'Chatbot Tư Vấn AI Website',
    };

    saveLead(finalLead);
    setPendingLead(null);

    const confirmationText = `Dạ em cảm ơn ${finalLead.name ? 'ba mẹ **' + finalLead.name + '**' : 'ba mẹ'} rất nhiều ạ! 🎉\n\nEm đã lưu lịch giữ **01 suất học thử miễn phí trọn vẹn 02 tiếng** tại **${formatBranchName(detectedBranch)}** (trung tâm đã chuẩn bị sẵn 100% màu nước, acrylic & giấy toan, bé không cần mang đồ ạ).\n\n📞 **Tư vấn viên tại ${getShortBranchName(detectedBranch)} sẽ kết bạn Zalo / liên hệ sớm nhất** qua số **${finalLead.phone}** để chốt khung giờ thuận tiện nhất cho gia đình mình nhé ạ! 🎨`;

    return {
      text: confirmationText,
      showLeadCard: false,
      leadCaptured: true,
    };
  }

  if (phone) {
    const intent = analyzeCustomerIntent(conversationHistory, userMessage);
    const branch = intent.branch || detectedBranch;

    if (branch) {
      saveLead({
        name: intent.detectedName,
        phone,
        branch,
        need: intent.need,
        rawNote: userMessage,
        source: 'Chatbot Tư Vấn AI Website',
      });
      setPendingLead(null);

      const confirmationText = `Dạ em đã nhận được thông tin và giữ **01 suất học thử miễn phí (02 tiếng)** chương trình **${intent.need}** tại **${formatBranchName(branch)}** rồi ạ! 🎉\n\n• **Họa phẩm:** Trung tâm chuẩn bị sẵn 100% màu vẽ & giấy toan tại xưởng.\n• **Sau buổi học thử:** Giáo viên sẽ gửi nhận xét năng lực + lộ trình riêng từng bài của con qua **Zalo ${phone}**.\n\nTư vấn viên cơ sở **${getShortBranchName(branch)}** sẽ liên hệ xác nhận ca học với mình ngay nhé ạ! 🎨`;

      return {
        text: confirmationText,
        showLeadCard: false,
        leadCaptured: true,
      };
    }

    setPendingLead({
      phone,
      name: intent.detectedName,
      need: intent.need,
      rawNote: userMessage,
    });

    const askBranchText = `Dạ em đã nhận được SĐT Zalo **${phone}** của mình rồi ạ! 🎉\n\nBa mẹ muốn đăng ký **buổi học thử miễn phí (02 tiếng)** tại cơ sở nào trong 5 cơ sở của Lớp Vẽ Số Không ạ? *(Bấm chọn nhanh cơ sở gần nhà bên dưới để em giữ sĩ số <= 10 bạn/lớp ngay nhé ạ!)*`;

    return {
      text: askBranchText,
      showLeadCard: false,
      leadCaptured: false,
      branchOptions: STUDIO_BRANCHES.map((b) => ({ id: b.id, name: b.shortLabel })),
    };
  }

  try {
    const turns = buildConversationTurns(conversationHistory, userMessage);
    const brainRes = await askConsultationBrain(turns, 'web');
    if (brainRes && brainRes.text) {
      return {
        text: brainRes.text,
        showLeadCard: Boolean(brainRes.showLeadCard) && isLeadCardRelevant(userMessage),
        quickReplies: brainRes.quickReplies || suggestQuickReplies(userMessage, brainRes.text),
      };
    }
  } catch (err) {
    console.warn('[Chatbot Engine] Fallback:', err);
  }

  return getLocalFallbackResponse(userMessage);
}

export function getLocalFallbackResponse(userMessage) {
  const text = userMessage.toLowerCase().trim();

  if (text.includes('online')) {
    return {
      text: `Dạ hiện tại trung tâm **chưa mở lớp Online** ạ, vì các thầy cô muốn kèm trực tiếp cầm cọ & pha màu nước/acrylic tại xưởng (tối đa **10 bạn/lớp** với **02 giáo viên chính + 01 trợ giảng**) để đạt chất lượng tốt nhất.\n\nBa mẹ đang ở khu vực nào tại **Hà Nội** hay **Hải Phòng** để em gửi cơ sở gần nhà nhất cho bé qua **học thử miễn phí 02 tiếng** ạ?`,
      showLeadCard: false,
      quickReplies: STUDIO_BRANCHES.map((b) => b.shortLabel),
    };
  }

  if (text.includes('học phí') || text.includes('giá') || text.includes('ưu đãi') || text.includes('bao nhiêu')) {
    return {
      text: `Dạ học phí tại **Lớp Vẽ Số Không** đã **bao gồm 100% họa phẩm** (mỗi buổi **02 tiếng**, đi buổi nào tích buổi đó, nghỉ báo trước được bảo lưu học bù ạ):\n\n📍 **Khu vực Hà Nội (Thanh Xuân, Yên Hòa, Mỹ Đình):**\n• **1 khóa (-20%):** 12 buổi = **2.000.000₫** | 30 buổi = **4.000.000₫**\n• **2 khóa (-25%):** 12 buổi = **1.875.000₫/khóa** | 30 buổi = **3.750.000₫/khóa**\n\n📍 **Khu vực Hải Phòng (Trại Lẻ, Phạm Minh Đức):**\n• **1 khóa (-35%):** 12 buổi = **1.625.000₫** | 30 buổi = **3.250.000₫**\n• **2 khóa (-40%):** 12 buổi = **1.500.000₫/khóa** | 30 buổi = **3.000.000₫/khóa**\n\n🎁 Bé được tặng **01 buổi học thử miễn phí (02 tiếng)** đánh giá năng lực trước khi đăng ký. Ba mẹ gần cơ sở nào để em giữ lịch thử cho con ạ?`,
      showLeadCard: isLeadCardRelevant(userMessage),
      quickReplies: ['⚡ Đặt buổi học thử 0đ (2h)', '📍 5 Cơ sở HN & HP', '⏰ Lịch học T3–CN'],
    };
  }

  if (text.includes('lịch') || text.includes('giờ') || text.includes('ca học') || text.includes('thứ 2') || text.includes('học bù')) {
    return {
      text: `Dạ lịch hoạt động tại cả 5 cơ sở **Lớp Vẽ Số Không** *(Thứ 2 hàng tuần nghỉ)*:\n\n• **Thứ 3 – Thứ 6:** 14h30–16h30 | 17h00–19h00 | 19h00–21h00\n• **Thứ 7 – Chủ Nhật:** 09h00–11h00 | 14h30–16h30 | 17h00–19h00\n\n✨ Đi học buổi nào tính buổi đó, nghỉ ốm/bận báo trước được **bảo lưu & học bù** không mất buổi. Ba mẹ muốn đặt **buổi học thử miễn phí 02 tiếng** cho bé vào chiều ngày thường hay cuối tuần này ạ?`,
      showLeadCard: isLeadCardRelevant(userMessage),
      quickReplies: ['⚡ Đặt buổi học thử 0đ (2h)', '💰 Bảng học phí & Ưu đãi'],
    };
  }

  return {
    text: `Dạ **Lớp Vẽ Số Không (Mỹ Thuật Số Không)** xin chào ba mẹ ạ! 🎨\n\n• 👩‍🎨 **Kèm sát cá nhân hóa:** Tối đa **10 bạn/ca** cùng **02 giáo viên chính ĐH Mỹ thuật + 01 trợ giảng**, mỗi bé 1 lộ trình riêng (*Không vẽ hộ – Không dựng hình hộ*).\n• 🎁 **Trải nghiệm trước:** Tặng **01 buổi học thử miễn phí trọn vẹn 02 tiếng** (đã chuẩn bị sẵn 100% màu nước & acrylic).\n• 📍 **05 Cơ sở trực tiếp:** Thanh Xuân, Yên Hòa, Mỹ Đình (HN) & Trại Lẻ, Phạm Minh Đức (HP).\n\nBé nhà mình mấy tuổi và gia đình đang ở khu vực nào để em tư vấn chi tiết nhất ạ?`,
    showLeadCard: false,
    quickReplies: ['💰 Bảng học phí & Ưu đãi', '⚡ Đặt buổi học thử 0đ (2h)', '👩‍🎨 Sĩ số & Giáo viên', '⏰ Lịch học & Học bù'],
  };
}
