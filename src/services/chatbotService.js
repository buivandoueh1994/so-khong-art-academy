// Knowledge Base & Smart Consultation Service for "LỚP VẼ SỐ KHÔNG" (Mỹ Thuật Số Không)
// Đồng bộ 100% dữ liệu từ Fanpage: https://www.facebook.com/lopvesokhong

import {
  STUDIO_BRAND,
  STUDIO_BRANCHES,
  KIDS_LEVELS,
  getBranchShortLabel,
} from '../data/studioData';
import { sendLeadToTelegram } from './telegramService.js';
import { sendLeadToGoogleSheet, formatBranchName } from './googleSheetService.js';
import { askGemini } from './geminiService.js';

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
  const phoneRegex = /(?:0|84|\+84)(?:3|5|7|8|9)[0-9]{8}\b/;
  const match = text.replace(/[\s.-]/g, '').match(phoneRegex);
  return match ? match[0] : null;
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
    /(?:tên\s*(?:em|mình|tôi|của\s*mình)?\s*(?:là)?)\s*[:]?\s*([A-Za-zÀ-ỹ\s]+)/i,
    /(?:mình\s*(?:tên\s*là|tên|là))\s*([A-Za-zÀ-ỹ\s]+)/i,
    /(?:em\s*(?:tên\s*là|tên|là))\s*([A-Za-zÀ-ỹ\s]+)/i,
    /(?:tôi\s*(?:tên\s*là|tên|là))\s*([A-Za-zÀ-ỹ\s]+)/i,
    /(?:chị|anh|cô|bác)\s+([A-Za-zÀ-ỹ]+)/i,
  ];
  for (const pattern of namePatterns) {
    const match = currentMessage.match(pattern);
    if (match && match[1]) {
      const raw = match[1].trim();
      const stopWords = ['là', 'ở', 'tại', 'nhé', 'nha', 'ạ', 'sđt', 'phone', 'zalo', 'qua', 'cho', 'với', 'nhá', 'muốn', 'cần', 'hỏi', 'có', 'gửi', 'lấy', 'số'];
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

  if (userText.includes('bé') || userText.includes('trẻ em') || userText.includes('con') || userText.includes('cháu')) {
    if (userText.includes('4') || userText.includes('5') || userText.includes('6')) {
      need = 'Lớp Vẽ Trẻ Em - Cấp 1: Khởi Động (4–6 tuổi)';
    } else if (userText.includes('7') || userText.includes('8') || userText.includes('9') || userText.includes('10') || userText.includes('11')) {
      need = 'Lớp Vẽ Trẻ Em - Cấp 2: Tăng Tốc (7–11 tuổi)';
    } else if (userText.includes('12') || userText.includes('13') || userText.includes('14') || userText.includes('15')) {
      need = 'Lớp Vẽ Trẻ Em - Cấp 3: Bứt Phá (12–15 tuổi)';
    } else {
      need = 'Lớp Vẽ Trẻ Em (4–15 tuổi)';
    }
  } else if (userText.includes('online')) {
    need = 'Lớp Vẽ Online tương tác trực tiếp';
  } else if (userText.includes('digital')) {
    need = 'Digital Painting & Minh họa';
  } else if (userText.includes('màu nước') || userText.includes('watercolor')) {
    need = 'Khóa Màu Nước (Watercolor)';
  } else if (userText.includes('acrylic')) {
    need = 'Khóa Acrylic Trên Toan Canvas';
  } else if (userText.includes('thời trang') || userText.includes('truyện tranh') || userText.includes('chì')) {
    need = 'Khóa Vẽ Chì, Truyện Tranh & Thời Trang';
  } else if (userText.includes('người lớn') || userText.includes('đi làm') || userText.includes('16+')) {
    need = 'Mỹ Thuật Người Lớn (16+) & Online';
  }

  return { detectedName, need, branch };
}

export function saveLead(leadData) {
  try {
    const newLead = {
      id: `lead_${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...leadData,
      source: leadData.source || 'Chatbot Tư Vấn',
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
  if (combined.includes('bé') || combined.includes('trẻ em') || combined.includes('khởi động') || combined.includes('tăng tốc') || combined.includes('bứt phá')) {
    return ['⚡ Đăng ký học thử 0đ cho bé', '📍 5 Cơ sở HN & HP', '⏰ Lịch học T3–CN', '💰 Ưu đãi học phí 25%'];
  }
  if (combined.includes('người lớn') || combined.includes('online') || combined.includes('acrylic') || combined.includes('màu nước') || combined.includes('digital')) {
    return ['⚡ Đăng ký học thử 0đ', '🖼️ Khóa Acrylic toan', '💻 Lớp Online', '⏰ Lịch ca tối 19h'];
  }
  if (combined.includes('cơ sở') || combined.includes('địa chỉ') || combined.includes('ở đâu') || combined.includes('hải phòng') || combined.includes('hà nội')) {
    return STUDIO_BRANCHES.map((b) => b.shortLabel);
  }
  return ['⚡ Học thử miễn phí 0đ', '🎨 Lớp Bé (4–15t)', '🖌️ Người lớn & Online', '📍 5 Cơ sở HN & HP'];
}

export function isLeadCardRelevant(userMessage, aiReply = '') {
  const combined = (userMessage + ' ' + aiReply).toLowerCase();
  return (
    combined.includes('học thử') ||
    combined.includes('đăng ký') ||
    combined.includes('số điện thoại') ||
    combined.includes('để lại số') ||
    combined.includes('zalo') ||
    combined.includes('giữ chỗ') ||
    combined.includes('học phí') ||
    combined.includes('lịch học')
  );
}

export function buildGeminiHistory(conversationHistory = [], currentMessage = '') {
  const history = (conversationHistory || [])
    .filter((m) => m && (m.text || m.content))
    .slice(-10)
    .map((m) => ({
      role: m.sender === 'user' || m.role === 'user' ? 'user' : 'model',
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
      source: 'Chatbot Tư Vấn AI',
    };

    saveLead(finalLead);
    setPendingLead(null);

    let aiReply = null;
    try {
      aiReply = await askGemini(buildGeminiHistory(conversationHistory, userMessage));
    } catch (_) {}

    const fallbackConfirmation = `Dạ em cảm ơn ${finalLead.name ? 'anh/chị **' + finalLead.name + '**' : 'mình'} rất nhiều ạ! 🎉\n\nEm đã lưu thông tin giữ **01 suất học thử miễn phí + kiểm tra năng khiếu** tại **${formatBranchName(detectedBranch)}**.\n\n📞 **Tư vấn viên tại ${getShortBranchName(detectedBranch)} sẽ liên hệ lại sớm nhất** qua SĐT/Zalo **${finalLead.phone}** để sắp xếp lịch học và áp dụng ưu đãi học phí lên đến 25% cho mình ạ! 🎨`;

    return {
      text: (aiReply && aiReply.trim()) || fallbackConfirmation,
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
        source: 'Chatbot Tư Vấn AI',
      });
      setPendingLead(null);

      let aiReply = null;
      try {
        aiReply = await askGemini(buildGeminiHistory(conversationHistory, userMessage));
      } catch (_) {}

      const fallbackConfirmation = `Dạ em cảm ơn ${intent.detectedName ? 'anh/chị **' + intent.detectedName + '**' : 'mình'} rất nhiều ạ! 🎉\n\nEm đã chuyển thông tin đăng ký giữ **01 suất học thử miễn phí (0đ)** chương trình **${intent.need}** tới **${formatBranchName(branch)}**.\n\n📞 **Tư vấn viên tại ${getShortBranchName(branch)} sẽ liên hệ lại sớm nhất** qua số điện thoại/Zalo **${phone}** để xếp ca học và tư vấn ưu đãi học phí đến 25% nhé ạ! 🎨`;

      return {
        text: (aiReply && aiReply.trim()) || fallbackConfirmation,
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

    let aiReply = null;
    try {
      aiReply = await askGemini(buildGeminiHistory(conversationHistory, userMessage));
    } catch (_) {}

    const fallbackAskBranch = `Dạ em đã nhận được SĐT **${phone}** của mình rồi ạ! 🎉\n\nAnh/chị muốn đăng ký học thử tại **cơ sở nào** trong 5 cơ sở của Lớp Vẽ Số Không ạ?\n\n📍 **Hà Nội (03 cơ sở):**\n• **CS1 Thanh Xuân:** LK 8TT2, 96–96B Nguyễn Huy Tưởng\n• **CS2 Cầu Giấy:** Số 22, Ngõ 259 Yên Hòa\n• **CS3 Mỹ Đình:** Số 22A Đồng Bát\n\n📍 **Hải Phòng (02 cơ sở):**\n• **CS4 Lê Chân:** Số 169A Phố Trại Lẻ\n• **CS5 Ngô Quyền:** Số 43 Phố Phạm Minh Đức\n\n*(Bấm chọn nhanh cơ sở bên dưới để em xếp lịch ngay nhé ạ!)*`;

    return {
      text: (aiReply && aiReply.trim()) || fallbackAskBranch,
      showLeadCard: false,
      leadCaptured: false,
      branchOptions: STUDIO_BRANCHES.map((b) => ({ id: b.id, name: b.shortLabel })),
    };
  }

  try {
    const geminiHistory = buildGeminiHistory(conversationHistory, userMessage);
    const aiReply = await askGemini(geminiHistory);
    if (aiReply && aiReply.trim()) {
      return {
        text: aiReply.trim(),
        showLeadCard: isLeadCardRelevant(userMessage, aiReply),
        quickReplies: suggestQuickReplies(userMessage, aiReply),
      };
    }
  } catch (err) {
    console.warn('[Chatbot Engine] Gemini fallback:', err);
  }

  return getLocalFallbackResponse(userMessage);
}

export function getLocalFallbackResponse(userMessage) {
  const text = userMessage.toLowerCase().trim();

  if (text.includes('địa chỉ') || text.includes('cơ sở') || text.includes('ở đâu') || text.includes('hải phòng') || text.includes('hà nội')) {
    return {
      text: `Dạ hiện tại **Hệ Thống Lớp Vẽ Số Không** có **05 cơ sở trực tiếp** cùng **Lớp Online** ạ:\n\n📍 **Hà Nội (03 cơ sở):**\n1. **CS1 Thanh Xuân:** LK 8TT2, 96–96B Nguyễn Huy Tưởng (0345 717 689)\n2. **CS2 Cầu Giấy:** Số 22, Ngõ 259 Yên Hòa (0345 717 588)\n3. **CS3 Mỹ Đình:** Số 22A Đồng Bát (0345 797 557)\n\n📍 **Hải Phòng (02 cơ sở):**\n4. **CS4 Lê Chân:** Số 169A Phố Trại Lẻ, Kênh Dương (0345 576 786)\n5. **CS5 Ngô Quyền:** Số 43 Phố Phạm Minh Đức, Gia Viên (0345 333 723)\n\n*(Lưu ý: Hiện trung tâm chưa có cơ sở tại Thủy Nguyên, nhưng có Lớp Online cho học viên ở xa ạ.)*\n\nAnh/chị đang gần cơ sở nào nhất ạ? Để lại SĐT/Zalo em xếp lịch học thử miễn phí cho mình nhé!`,
      showLeadCard: true,
      quickReplies: STUDIO_BRANCHES.map((b) => b.shortLabel),
    };
  }

  if (text.includes('bé') || text.includes('trẻ em') || text.includes('con') || text.includes('4–15') || text.includes('tuổi')) {
    return {
      text: `Dạ Lớp Vẽ Trẻ Em tại **Lớp Vẽ Số Không** nhận các bé từ **4 đến 15 tuổi** theo **Lộ trình "Thành họa sĩ" 3 Cấp độ**:\n\n• **Cấp 1: Khởi Động (4–6 tuổi)** — Khám phá thế giới sắc màu, vui chơi với nghệ thuật.\n• **Cấp 2: Tăng Tốc (7–11 tuổi)** — Làm chủ kỹ năng, thử thách nhiều chất liệu & phong cách.\n• **Cấp 3: Bứt Phá (12–15 tuổi)** — Định hình phong cách riêng, kỹ thuật chuyên sâu.\n\n✨ Tôn chỉ **Không vẽ hộ – Không dựng hình hộ – Không pha màu hộ**, bao trọn dụng cụ & có Triển lãm tranh cuối khóa!\n\nBé nhà mình năm nay mấy tuổi và ở khu vực nào ạ? Ba mẹ để lại SĐT em đặt buổi **học thử miễn phí + kiểm tra năng khiếu** cho con nhé!`,
      showLeadCard: true,
      quickReplies: ['⚡ Đăng ký học thử 0đ cho bé', '📍 5 Cơ sở HN & HP', '💰 Ưu đãi học phí 25%'],
    };
  }

  if (text.includes('học phí') || text.includes('giá') || text.includes('ưu đãi') || text.includes('25%')) {
    return {
      text: `Dạ tại **Lớp Vẽ Số Không**:\n🎁 **Tặng buổi học thử miễn phí (0đ)** + **Kiểm tra năng khiếu** — *"Học thử miễn phí – Hài lòng mới đăng ký!"*\n🔥 Hiện đang có **ưu đãi học phí lên đến 25%** cho học viên đăng ký mới.\n🎨 **Học phí đã bao gồm toàn bộ dụng cụ và vật liệu học tập** (không phát sinh phụ phí).\n\nAnh/chị để lại **SĐT/Zalo** và **cơ sở gần nhà** để tư vấn viên gửi bảng học phí chi tiết theo độ tuổi của mình nhé ạ!`,
      showLeadCard: true,
      quickReplies: ['⚡ Giữ suất học thử 0đ', '📍 5 Cơ sở HN & HP', '⏰ Lịch học T3–CN'],
    };
  }

  if (text.includes('lịch') || text.includes('giờ') || text.includes('ca học') || text.includes('cuối tuần') || text.includes('tối')) {
    return {
      text: `Dạ lịch học tại **Lớp Vẽ Số Không** rất linh hoạt từ **Thứ 3 đến Chủ Nhật** ạ:\n\n• **Ca Sáng (Thứ 7 & CN):** 09:00 – 11:00\n• **Ca Chiều (Thứ 3 – CN):** 14:30 – 16:30 | 17:00 – 19:00\n• **Ca Tối (Thứ 3 – Thứ 6):** 19:00 – 21:00\n• **Lớp Online:** Xếp lịch tương tác trực tiếp linh hoạt.\n\nAnh/chị để lại **SĐT/Zalo** để trung tâm kiểm tra chỗ trống và giữ ca học thử thuận tiện nhất cho mình nhé!`,
      showLeadCard: true,
      quickReplies: ['⚡ Đăng ký học thử 0đ', '📍 5 Cơ sở HN & HP'],
    };
  }

  return {
    text: `Dạ trung tâm **Lớp Vẽ Số Không (Mỹ Thuật Số Không)** luôn sẵn sàng hỗ trợ anh/chị ạ! 🎨\n\n• 🎨 **Lớp Trẻ Em (4–15 tuổi):** 3 Cấp độ (Khởi Động, Tăng Tốc, Bứt Phá)\n• 🖌️ **Mỹ Thuật Mọi Lứa Tuổi (16+) & Lớp Online:** Acrylic, Màu nước, Sáp dầu, Chì, Truyện tranh, Thời trang, Digital Painting\n• ⚡ **Ưu đãi:** Học thử miễn phí + Kiểm tra năng khiếu + Ưu đãi học phí đến **25%**\n• 📍 **05 Cơ sở:** Thanh Xuân, Yên Hòa (Cầu Giấy), Mỹ Đình (HN) & Lê Chân, Ngô Quyền (HP)\n\nAnh/chị đang quan tâm thông tin nào nhất ạ? Nhắn em hoặc bấm các gợi ý bên dưới nhé!`,
    showLeadCard: true,
    quickReplies: ['🎨 Lớp vẽ cho bé (4–15t)', '🖌️ Người lớn & Online', '📍 5 Cơ sở HN & HP', '💰 Ưu đãi học phí 25%'],
  };
}
