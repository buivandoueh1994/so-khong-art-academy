// Google Sheet Webhook Service for "LỚP VẼ SỐ KHÔNG" (Mỹ Thuật Số Không)
// Webhook Endpoint: Google Apps Script Web App
// Tab Route: 'art_center'

import { STUDIO_BRANCHES, getBranchById, getBranchFullDisplay } from '../data/studioData';
import { trackMetaLead, captureAdAttribution } from './metaPixelService';

const ADS_WAR_ROOM_BEACON_URL = 'https://tro-ly-ca-nhan-pi.vercel.app/api/ads-lead-beacon';

export const GOOGLE_SHEET_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbx-QE3ampBHhFNLpUOqATB7T3y9bsrAoGALJ95uxc7-JpWpPs9-QDqlGfsaifBJqPiY/exec';

const recentSentLeads = new Map();

export function normalizeVietnamesePhone(rawPhone) {
  if (!rawPhone) return null;

  let clean = String(rawPhone).trim().replace(/[\s.\-()]/g, '');

  if (clean.startsWith('+84')) {
    clean = '0' + clean.slice(3);
  } else if (clean.startsWith('84') && clean.length === 11) {
    clean = '0' + clean.slice(2);
  }

  const vnPhoneRegex = /^0(3|5|7|8|9)[0-9]{8}$/;
  return vnPhoneRegex.test(clean) ? clean : null;
}

export function formatBranchName(branchId) {
  if (!branchId) return '';

  const exact = getBranchById(branchId);
  if (exact) return getBranchFullDisplay(exact.id);

  const str = String(branchId).toLowerCase().trim();
  for (const branch of STUDIO_BRANCHES) {
    if (branch.keywords.some((kw) => str.includes(kw))) {
      return getBranchFullDisplay(branch.id);
    }
  }

  if (str.includes('hải phòng') || str.includes('hai phong')) {
    return 'Cơ sở Hải Phòng (CS4 Lê Chân / CS5 Ngô Quyền)';
  }
  if (str.includes('hà nội') || str.includes('ha noi')) {
    return 'Cơ sở Hà Nội (CS1 Thanh Xuân / CS2 Cầu Giấy / CS3 Mỹ Đình)';
  }
  return branchId;
}

export function formatCourseName(courseId) {
  const courseMap = {
    kids: 'Lớp Vẽ Trẻ Em (4–15 tuổi)',
    adults: 'Mỹ Thuật Người Lớn (16+) & Online',
    '4-6': 'Cấp 1: Khởi Động (4–6 tuổi)',
    '7-11': 'Cấp 2: Tăng Tốc (7–11 tuổi)',
    '12-15': 'Cấp 3: Bứt Phá (12–15 tuổi)',
    acrylic: 'Khóa Acrylic Trên Toan Canvas',
    watercolor: 'Khóa Màu Nước (Watercolor)',
    sketching: 'Khóa Vẽ Chì, Phác Thảo & Thời Trang',
    digital: 'Khóa Digital Painting & Lớp Online',
  };
  return courseMap[courseId] || courseId || null;
}

export async function sendLeadToGoogleSheet(leadData = {}) {
  try {
    const rawPhone = leadData.phone;
    const cleanPhone = normalizeVietnamesePhone(rawPhone);

    if (!cleanPhone) {
      console.warn(
        '[Google Sheet Service] Bỏ qua: Số điện thoại không hợp lệ hoặc không đúng định dạng VN:',
        rawPhone
      );
      return false;
    }

    const formattedBranch = formatBranchName(leadData.branch);
    if (!formattedBranch) {
      console.warn('[Google Sheet Service] Bỏ qua: Chưa có cơ sở mong muốn học.');
      return false;
    }

    const now = Date.now();
    const lastSentTime = recentSentLeads.get(cleanPhone);
    if (lastSentTime && now - lastSentTime < 5 * 60 * 1000) {
      console.log(`[Google Sheet Service] Bỏ qua: SĐT ${cleanPhone} đã được gửi cách đây ít phút.`);
      return false;
    }

    const formattedName = leadData.name ? String(leadData.name).trim() : '';

    const formattedNeed =
      leadData.need ||
      leadData.courseName ||
      formatCourseName(leadData.course) ||
      'Quan tâm đăng ký học thử miễn phí (0đ)';

    const noteParts = [];
    if (leadData.preferredTime || leadData.preferredSchedule) {
      noteParts.push(`Lịch học: ${leadData.preferredTime || leadData.preferredSchedule}`);
    }
    if (leadData.age || leadData.childAge) {
      noteParts.push(`Độ tuổi: ${leadData.age || leadData.childAge}`);
    }
    if (leadData.source) {
      noteParts.push(`Nguồn: ${leadData.source}`);
    }
    if (leadData.note) {
      noteParts.push(`Ghi chú: ${leadData.note}`);
    } else if (leadData.rawNote) {
      noteParts.push(`Tin nhắn: "${leadData.rawNote}"`);
    }

    const formattedNote = noteParts.join(' | ');

    const payload = {
      source: 'art_center',
      name: formattedName,
      phone: cleanPhone,
      branch: formattedBranch,
      co_so: formattedBranch,
      coso: formattedBranch,
      need: formattedBranch,
      note: formattedNeed,
      course: formattedNeed,
      course_name: formattedNeed,
      psid: formattedNote || 'Nguồn: Website Lớp Vẽ Số Không',
    };

    try {
      const response = await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
        redirect: 'follow',
      });

      if (response && response.ok) {
        try {
          await response.json();
        } catch (_) {}
      }
    } catch (fetchErr) {
      try {
        await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });
      } catch (fallbackErr) {
        console.error('[Google Sheet Service] Lỗi fallback:', fallbackErr);
      }
    }

    recentSentLeads.set(cleanPhone, now);
    trackMetaLead({
      content_name: formattedNeed,
      content_category: formattedBranch,
    });

    // Non-blocking sync to AI Ads War Room V6.0 (ads_lead_events + Telegram alert)
    try {
      const attr = captureAdAttribution();
      const adClickId = attr?.fbclid ? `fbclid:${attr.fbclid}` : attr?.gclid || '';
      fetch(ADS_WAR_ROOM_BEACON_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountSlug: 'lop_ve_so_khong',
          eventType: leadData.source === 'chatbot' ? 'chatbot_lead' : 'trial_form',
          customerName: formattedName,
          customerPhone: cleanPhone,
          guestCount: formattedNeed,
          bookingTime: leadData.preferredTime || leadData.preferredSchedule || '',
          gclid: adClickId,
          utmSource: attr?.utmSource || 'website_direct',
          utmCampaign: attr?.utmCampaign || '',
          note: `${formattedBranch}${formattedNote ? ` | ${formattedNote}` : ''}`,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch (_) {}

    return true;
  } catch (error) {
    console.error('[Google Sheet Service] Lỗi khi gửi Webhook tới Google Sheet:', error);
    return false;
  }
}
