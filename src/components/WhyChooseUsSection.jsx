import React from 'react';
import {
  Brain,
  UserCheck,
  Award,
  Calendar,
  Laptop,
  Palette,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { STUDIO_BRAND, STUDIO_MEDIUMS } from '../data/studioData';

export const WhyChooseUsSection = ({ onOpenTrialModal, onNavigateKids, onNavigateAdults }) => {
  return (
    <section className="py-12 lg:py-16 bg-stone-50/70 border-y border-stone-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-charcoal-900 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border border-amber-300 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Vì Sao Chọn Lớp Vẽ Số Không?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-black text-charcoal-900 tracking-tight leading-snug mb-2">
            Học vẽ nhẹ nhàng, tiến bộ thật mỗi buổi
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-600">
            8+ chất liệu sáng tạo — tôn chỉ <strong>"{STUDIO_BRAND.manifesto}"</strong>.
          </p>
        </div>

        {/* 8 Mediums Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {STUDIO_MEDIUMS.map((m, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 bg-white text-charcoal-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-200 shadow-2xs"
            >
              <span>{m.icon}</span>
              <span>{m.label}</span>
            </span>
          ))}
        </div>

        {/* 2-Column Concise Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          
          {/* COLUMN 1: TRẺ EM */}
          <div className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-amber-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400 text-charcoal-900 flex items-center justify-center text-lg border border-zinc-900">
                    🎨
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
                      Trẻ Em (4 – 15 Tuổi)
                    </span>
                    <h3 className="text-lg sm:text-xl font-heading font-black text-charcoal-900">
                      Học Mà Chơi – Phát Triển Tư Duy
                    </h3>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/70 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-400 text-charcoal-900 flex items-center justify-center flex-shrink-0">
                    <Brain className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-bold text-charcoal-900">
                      Rời xa màn hình điện thoại
                    </h4>
                    <p className="text-xs text-charcoal-700 mt-0.5">
                      Rèn sự tập trung, kiên nhẫn và tự tin bộc lộ cảm xúc qua màu sắc.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/70 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-400 text-charcoal-900 flex items-center justify-center flex-shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-bold text-charcoal-900">
                      100% không vẽ hộ – giáo án riêng
                    </h4>
                    <p className="text-xs text-charcoal-700 mt-0.5">
                      Giáo viên Mỹ thuật hướng dẫn từng bước để con tự hoàn thiện bức tranh.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/70 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-400 text-charcoal-900 flex items-center justify-center flex-shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-bold text-charcoal-900">
                      Triển lãm tranh cuối khóa
                    </h4>
                    <p className="text-xs text-charcoal-700 mt-0.5">
                      Bé trưng bày bộ sưu tập tác phẩm và rèn kỹ năng thuyết trình tự tin.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-amber-100 flex items-center justify-between">
              <span className="text-xs text-charcoal-600 font-medium">Đã bao gồm 100% họa cụ</span>
              <button
                onClick={onNavigateKids}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-heading font-black text-charcoal-900 hover:text-charcoal-800 group"
              >
                <span>Xem 3 Cấp độ</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* COLUMN 2: NGƯỜI LỚN & ONLINE */}
          <div className="bg-white rounded-3xl p-6 border-2 border-stone-300 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-charcoal-900 text-amber-200 flex items-center justify-center text-lg">
                    🖌️
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-charcoal-600 uppercase tracking-wider block">
                      Người Lớn (16+) &amp; Lớp Online
                    </span>
                    <h3 className="text-lg sm:text-xl font-heading font-black text-charcoal-900">
                      Ai Cũng Vẽ Được Từ Số 0
                    </h3>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-charcoal-900 text-amber-200 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-bold text-charcoal-900">
                      Ca chiều, tối &amp; cuối tuần linh hoạt
                    </h4>
                    <p className="text-xs text-charcoal-700 mt-0.5">
                      Mở lớp Thứ 3 – Chủ Nhật (14h30, 17h00, 19h00 &amp; sáng cuối tuần), dễ học bù.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-charcoal-900 text-amber-200 flex items-center justify-center flex-shrink-0">
                    <Palette className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-bold text-charcoal-900">
                      Tự chọn chất liệu yêu thích
                    </h4>
                    <p className="text-xs text-charcoal-700 mt-0.5">
                      Acrylic trên toan, Màu nước, Chì phác thảo, Thời trang hay Digital Painting.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-charcoal-900 text-amber-200 flex items-center justify-center flex-shrink-0">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-bold text-charcoal-900">
                      Trực tiếp 5 cơ sở hoặc Lớp Online
                    </h4>
                    <p className="text-xs text-charcoal-700 mt-0.5">
                      Học tại xưởng ở Hà Nội – Hải Phòng hoặc học Online kèm sát toàn quốc.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-stone-200 flex items-center justify-between">
              <span className="text-xs text-charcoal-600 font-medium">Không cần năng khiếu</span>
              <button
                onClick={onNavigateAdults}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-heading font-black text-charcoal-900 hover:text-charcoal-800 group"
              >
                <span>Xem chi tiết</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>

        {/* Compact Assurance Callout */}
        <div className="mt-8 bg-white rounded-2xl p-4 sm:p-5 border-2 border-stone-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-sm font-heading font-bold text-charcoal-900">
                {STUDIO_BRAND.promise} • Ưu đãi học phí đến {STUDIO_BRAND.promoDiscount}
              </h5>
              <p className="text-xs text-charcoal-600">
                Tặng buổi học thử miễn phí + kiểm tra năng khiếu 1:1.
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenTrialModal && onOpenTrialModal()}
            className="w-full sm:w-auto px-5 py-2.5 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-xs sm:text-sm rounded-xl border-2 border-zinc-900 shadow-[2px_2px_0px_#18181B] hover:-translate-y-0.5 transition-all flex-shrink-0 text-center"
          >
            Đăng ký học thử 0đ
          </button>
        </div>
      </div>
    </section>
  );
};
