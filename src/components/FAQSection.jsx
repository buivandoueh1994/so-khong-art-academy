import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { STUDIO_BRAND } from '../data/studioData';

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'Bé chưa từng học vẽ bao giờ, không có năng khiếu thì có học được không?',
      a: 'Hoàn toàn được ạ! Tại Lớp Vẽ Số Không, chúng tôi tin rằng ai cũng có thể vẽ đẹp khi có phương pháp đúng. Ngay ở buổi học thử miễn phí đầu tiên, giáo viên sẽ kiểm tra năng khiếu, đánh giá nét vẽ & sở thích để xây dựng lộ trình cá nhân hóa từ con số 0 cho bé (từ 4 tuổi trở lên) và học viên mọi lứa tuổi.'
    },
    {
      q: 'Học thử miễn phí và học chính thức có phải tự chuẩn bị màu vẽ, dụng cụ không?',
      a: 'Không cần ạ! Cả buổi học thử miễn phí (0đ) lẫn các khóa học chính thức tại Lớp Vẽ Số Không đều ĐÃ BAO GỒM đầy đủ dụng cụ và vật liệu học tập (màu nước, sáp dầu, màu Acrylic, toan vẽ, giấy mỹ thuật, cọ, tạp dề...). Học viên chỉ cần đến lớp với tinh thần thoải mái nhất.'
    },
    {
      q: 'Lớp Vẽ Số Không hiện có những cơ sở nào? Có lớp học Online không?',
      a: 'Hệ thống hiện có 05 cơ sở trực tiếp: tại Hà Nội gồm CS1 Thanh Xuân (LK 8TT2, 96–96B Nguyễn Huy Tưởng), CS2 Cầu Giấy (Số 22, Ngõ 259 Yên Hòa), CS3 Mỹ Đình (Số 22A Đồng Bát); tại Hải Phòng gồm CS4 Lê Chân (169A Phố Trại Lẻ) và CS5 Ngô Quyền (43 Phố Phạm Minh Đức). Ngoài ra trung tâm có tổ chức Lớp Online tương tác trực tiếp cho học viên ở xa.'
    },
    {
      q: 'Quy tắc "Không vẽ hộ – Không dựng hình hộ – Không pha màu hộ" có khiến bé khó hoàn thành tranh không?',
      a: 'Ngược lại, đây là lý do giúp các con tiến bộ thực chất và yêu thích việc vẽ lâu dài! Giáo viên tốt nghiệp các trường Mỹ thuật sẽ hướng dẫn chia nhỏ từng bước, phân tích cách dựng hình và gợi ý cách pha màu để tự tay con làm chủ cây cọ. Nhờ vậy mỗi bức tranh mang về đều là thành quả thật đáng tự hào của chính bé.'
    },
    {
      q: 'Lịch học tại trung tâm có linh hoạt không? Bận có được sắp xếp học bù không?',
      a: 'Lịch học tại Số Không rất linh hoạt từ Thứ 3 đến Chủ Nhật: Ca Chiều (14h30–16h30 và 17h00–19h00), Ca Tối Thứ 3–Thứ 6 (19h00–21h00) và Ca Sáng Cuối Tuần (09h00–11h00). Phụ huynh có thể chọn khung giờ phù hợp với lịch học ở trường của con và được hỗ trợ sắp xếp ca học bù khi bận đột xuất.'
    },
    {
      q: 'Học phí các khóa học và ưu đãi hiện tại như thế nào?',
      a: `Học phí được thiết kế linh hoạt theo từng cấp độ (Khởi Động 4–6t, Tăng Tốc 7–11t, Bứt Phá 12–15t và lớp Người lớn/Online) và đã bao gồm 100% họa cụ. Hiện trung tâm đang có chương trình Tặng buổi học thử miễn phí (hài lòng mới đăng ký) cùng Ưu đãi học phí lên đến ${STUDIO_BRAND.promoDiscount}. Ba mẹ vui lòng để lại SĐT hoặc gọi Hotline ${STUDIO_BRAND.hotlineDisplay} để nhận bảng học phí chi tiết của cơ sở gần nhà nhất ạ!`
    }
  ];

  return (
    <section id="faq" className="py-16 lg:py-20 bg-white border-t border-amber-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-charcoal-900 text-xs font-bold px-3 py-1 rounded-full border border-amber-300 uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
            Giải Đáp Thắc Mắc
          </div>
          <h2 className="text-2xl sm:text-4xl font-heading font-black tracking-tight text-charcoal-900">
            Những câu hỏi phụ huynh &amp; học viên thường gặp
          </h2>
          <p className="mt-2 text-sm text-charcoal-600">
            Cần tư vấn thêm? Liên hệ ngay Hotline/Zalo <a href={`tel:${STUDIO_BRAND.hotlineTel}`} className="font-bold text-charcoal-900 underline">{STUDIO_BRAND.hotlineDisplay}</a> hoặc nhắn tin qua Fanpage Lớp vẽ số không.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border-2 transition-all overflow-hidden ${
                  isOpen
                    ? 'border-charcoal-900 bg-amber-50/40 shadow-[3px_3px_0px_#18181B]'
                    : 'border-stone-200 bg-white hover:border-stone-400'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-heading font-bold text-sm sm:text-base text-charcoal-900 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-amber-300 text-charcoal-900 text-xs font-black flex items-center justify-center flex-shrink-0">
                      ?
                    </span>
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-charcoal-700 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'transform rotate-180 text-amber-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-charcoal-700 leading-relaxed border-t border-amber-200/60 bg-amber-50/20">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
