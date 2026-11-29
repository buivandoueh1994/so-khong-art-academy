// Telegram Notification Service for LỚP VẼ SỐ KHÔNG (Mỹ Thuật Số Không)
// Bot: @trungtamve_bot
// Chat ID: 7603716054

import { getBranchById } from '../data/studioData';

const TELEGRAM_BOT_TOKEN = '8825045028:AAHkGZAqJh_c48SuhdtUbdZFYnZKf4HE0MQ';
const TELEGRAM_CHAT_ID = '7603716054';

const recentSentLeads = new Map();

export async function sendLeadToTelegram(leadData) {
  try {
    const { name, phone, course, need, branch, preferredTime, source, rawNote } = leadData;

    if (!phone || String(phone).trim().length < 8) {
      console.warn('[Telegram Service] Bỏ qua: Không có số điện thoại hợp lệ.');
      return false;
    }

    const cleanPhone = String(phone).replace(/[\s.-]/g, '');

    const now = Date.now();
    const lastSentTime = recentSentLeads.get(cleanPhone);
    if (lastSentTime && now - lastSentTime < 5 * 60 * 1000) {
      return false;
    }

    recentSentLeads.set(cleanPhone, now);

    const branchObj = getBranchById(branch);
    const formattedBranch = branchObj
      ? `${branchObj.code}: ${branchObj.name} — ${branchObj.address} (Hotline: ${branchObj.hotlineDisplay})`
      : branch || 'Chưa chọn cơ sở';

    const courseMap = {
      kids: '🎨 Lớp Vẽ Trẻ Em (4–15 tuổi)',
      adults: '🖌️ Mỹ Thuật Người Lớn (16+) & Online',
      '4-6': '🐣 Cấp 1: Khởi Động (4–6 tuổi)',
      '7-11': '🎨 Cấp 2: Tăng Tốc (7–11 tuổi)',
      '12-15': '🏛️ Cấp 3: Bứt Phá (12–15 tuổi)',
      acrylic: '🖼️ Khóa Acrylic Trên Toan Canvas',
      watercolor: '💧 Khóa Màu Nước (Watercolor)',
      sketching: '✏️ Khóa Vẽ Chì, Phác Thảo & Thời Trang',
      digital: '💻 Khóa Digital Painting & Lớp Online',
    };

    const formattedCourse = need || courseMap[course] || course || 'Quan tâm học thử miễn phí (0đ)';

    const timeString = new Date().toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    const messageLines = [
      '🎨 <b>CÓ LEAD MỚI — LỚP VẼ SỐ KHÔNG</b> 🎨',
      '━━━━━━━━━━━━━━━━━━━━━━',
      `👤 <b>Họ tên:</b> ${name || 'Khách hàng'}`,
      `📞 <b>SĐT / Zalo:</b> <code>${cleanPhone}</code>`,
      `📚 <b>Khóa học:</b> ${formattedCourse}`,
      `📍 <b>Cơ sở:</b> ${formattedBranch}`,
      preferredTime ? `⏰ <b>Khung giờ:</b> ${preferredTime}` : null,
      `💬 <b>Nguồn đăng ký:</b> ${source || 'Website Lớp Vẽ Số Không'}`,
      rawNote ? `📝 <b>Ghi chú / Tin nhắn:</b> <i>"${rawNote}"</i>` : null,
      `🕒 <b>Thời gian nhận:</b> ${timeString}`,
      '━━━━━━━━━━━━━━━━━━━━━━',
      '⚡ <b>Ưu đãi:</b> Học thử miễn phí + Kiểm tra năng khiếu + Ưu đãi đến 25%',
      '👉 <i>Vui lòng gọi điện hoặc nhắn Zalo tư vấn sớm nhất!</i>',
    ].filter(Boolean);

    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: messageLines.join('\n'),
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      }
    );

    const result = await response.json();
    return Boolean(result.ok);
  } catch (error) {
    console.error('[Telegram Service] Lỗi kết nối:', error);
    return false;
  }
}
