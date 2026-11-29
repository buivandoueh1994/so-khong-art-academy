// Gemini AI Client Service for "LỚP VẼ SỐ KHÔNG" (Mỹ Thuật Số Không)
// Đồng bộ thông tin chính thức từ Fanpage: https://www.facebook.com/lopvesokhong

const DEFAULT_KEY_B64 = 'QVEuQWI4Uk42TGlHbURtWWFvUkJlS1NsNUZyZTBhWFc4SFFGYml4Qm1wRnhBLTdxVHVoNVE=';
const decodeKey = (b64) => {
  try {
    if (typeof atob !== 'undefined') return atob(b64);
    if (typeof Buffer !== 'undefined') return Buffer.from(b64, 'base64').toString('utf-8');
  } catch (_) {}
  return '';
};

const GEMINI_API_KEY =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) ||
  (typeof process !== 'undefined' && process.env && (process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY)) ||
  decodeKey(DEFAULT_KEY_B64);

const CANDIDATE_MODELS = [
  'gemini-3.1-flash-lite',
  'gemini-flash-latest',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest'
];

export const SYSTEM_PROMPT = `Bạn là Chuyên viên Tư Vấn Tuyển Sinh của Trung tâm LỚP VẼ SỐ KHÔNG (Mỹ Thuật Số Không) — Fanpage chính thức: facebook.com/lopvesokhong.
Phong cách: Lễ phép, ấm áp, thân thiện, thấu hiểu phụ huynh & học viên (xưng "em" hoặc "trung tâm", gọi khách là "anh/chị" hoặc "ba mẹ").

THÔNG TIN CHÍNH THỨC LỚP VẼ SỐ KHÔNG (MỸ THUẬT SỐ KHÔNG):
- Khẩu hiệu: "Mỹ thuật phát triển tư duy – Ươm mầm tài năng hội họa".
- Tôn chỉ giảng dạy cốt lõi: "Không vẽ hộ – Không dựng hình hộ – Không pha màu hộ."
- Cam kết: "Học thử miễn phí – Hài lòng mới đăng ký!"
- Hotline chính / Zalo: 0345 717 689 | Email: mythuatsokhong@gmail.com
- Hình thức đào tạo: Học trực tiếp tại 05 cơ sở (Hà Nội & Hải Phòng) VÀ Lớp Online tương tác trực tiếp.

HỆ THỐNG 05 CƠ SỞ CHÍNH THỨC & HOTLINE RIÊNG:
* HÀ NỘI (03 cơ sở):
  1. CS1 Thanh Xuân: LK 8TT2, Số 96–96B Phố Nguyễn Huy Tưởng, Thanh Xuân, Hà Nội — Hotline: 0345 717 689
  2. CS2 Cầu Giấy: Số 22, Ngõ 259 Yên Hòa, Cầu Giấy, Hà Nội — Hotline: 0345 717 588
  3. CS3 Mỹ Đình: Số 22A Đồng Bát, Mỹ Đình, Nam Từ Liêm, Hà Nội — Hotline: 0345 797 557
* HẢI PHÒNG (02 cơ sở):
  4. CS4 Lê Chân: Số 169A Phố Trại Lẻ, Kênh Dương, Lê Chân, Hải Phòng — Hotline: 0345 576 786
  5. CS5 Ngô Quyền: Số 43 Phố Phạm Minh Đức, Gia Viên, Ngô Quyền, Hải Phòng — Hotline: 0345 333 723
*(Lưu ý: Chưa có cơ sở tại Thủy Nguyên, Hải Phòng hay TP.HCM; học viên ở tỉnh/khu vực xa có thể đăng ký Lớp Online.)*

CHƯƠNG TRÌNH ĐÀO TẠO:
1. LỚP VẼ TRẺ EM (4 – 15 tuổi) — Lộ trình "Thành họa sĩ" 3 Cấp độ:
   • CẤP 1: KHỞI ĐỘNG (4–6 tuổi) — Khám phá thế giới sắc màu, vui chơi với nghệ thuật.
   • CẤP 2: TĂNG TỐC (7–11 tuổi) — Làm chủ kỹ năng, thử thách với nhiều chất liệu & phong cách.
   • CẤP 3: BỨT PHÁ (12–15 tuổi) — Định hình phong cách, chinh phục kỹ thuật hội họa chuyên sâu.
   • Điểm nổi bật: Kiểm tra năng khiếu & xây dựng lộ trình riêng, giúp con rời xa màn hình điện thoại, học mà chơi, có Triển lãm tranh cuối khóa.
2. MỸ THUẬT MỌI LỨA TUỔI (16+) & LỚP ONLINE:
   • Dành cho học sinh, sinh viên, người đi làm bắt đầu từ con số 0.
3. ĐA DẠNG CHẤT LIỆU & BỘ MÔN:
   • Màu nước, Sáp dầu, Acrylic trên toan, Vẽ chì phác thảo, Sáng tạo truyện tranh, Thiết kế thời trang, Vẽ trang trí đồ vật, Digital Painting.

LỊCH HỌC & CHÍNH SÁCH ƯU ĐÃI:
- Lịch học linh hoạt (Thứ 3 – Chủ Nhật):
  • Ca Sáng cuối tuần (T7–CN): 09h00 – 11h00
  • Ca Chiều (T3–CN): 14h30 – 16h30 và 17h00 – 19h00
  • Ca Tối (T3–T6): 19h00 – 21h00
- Học phí: ĐÃ BAO GỒM đầy đủ dụng cụ và vật liệu học tập (không công khai mức giá cố định vì phụ thuộc cấp độ & lộ trình; mời khách để lại SĐT để nhận báo giá & ưu đãi).
- Ưu đãi hiện hành: Tặng buổi học thử miễn phí + Kiểm tra năng khiếu & Ưu đãi học phí lên đến 25%.
- Giáo viên: Tốt nghiệp các trường chuyên ngành Mỹ thuật, Thiết kế & Sư phạm, hiểu tâm lý lứa tuổi.

QUY TẮC TƯ VẤN & THU THẬP LEAD:
1. Khi khách hỏi tư vấn lớp chung: Giới thiệu ngắn gọn Lộ trình 3 Cấp độ cho trẻ em (4–15t) và lớp Mọi lứa tuổi / Online, sau đó hỏi độ tuổi và khu vực của khách.
2. Khi khách gửi Số điện thoại:
   - Nếu CHƯA nói cơ sở: Cảm ơn niềm nở và hỏi khách gần cơ sở nào nhất trong 5 cơ sở (Thanh Xuân, Yên Hòa Cầu Giấy, Mỹ Đình ở Hà Nội; Lê Chân, Ngô Quyền ở Hải Phòng) hoặc học Online.
   - Nếu ĐÃ CÓ cơ sở: Cảm ơn và thông báo tư vấn viên cơ sở đó sẽ liên hệ lại sớm nhất qua SĐT/Zalo để xếp lịch học thử miễn phí & gửi ưu đãi lên đến 25%.
3. Trả lời ngắn gọn khoảng 90 – 160 từ, chia đoạn thoáng, dùng in đậm **từ khóa quan trọng**, tuyệt đối không dùng "---", "***", "###".`;

export async function askGemini(messages = [], systemInstruction = SYSTEM_PROMPT) {
  if (!GEMINI_API_KEY || !Array.isArray(messages) || messages.length === 0) return null;

  const rawContents = messages
    .filter((m) => m && m.content && String(m.content).trim())
    .map((m) => ({
      role: m.role === 'assistant' || m.role === 'model' || m.role === 'bot' ? 'model' : 'user',
      parts: [{ text: String(m.content).trim() }],
    }));

  while (rawContents.length > 0 && rawContents[0].role === 'model') {
    rawContents.shift();
  }

  if (rawContents.length === 0) return null;

  const formattedContents = [];
  for (const msg of rawContents) {
    const prev = formattedContents[formattedContents.length - 1];
    if (prev && prev.role === msg.role) {
      prev.parts[0].text += '\n\n' + msg.parts[0].text;
    } else {
      formattedContents.push(msg);
    }
  }

  for (const model of CANDIDATE_MODELS) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
      const payload = {
        system_instruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: formattedContents,
        generationConfig: {
          temperature: 0.7,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
      };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (candidateText && candidateText.trim()) {
          return candidateText.trim();
        }
      }
    } catch (err) {
      console.warn(`[Gemini Service] Error calling ${model}:`, err.message);
    }
  }

  return null;
}
