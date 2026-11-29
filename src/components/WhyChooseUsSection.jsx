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
    <section className="py-14 lg:py-20 bg-stone-50/70 border-b border-stone-200/80 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-charcoal-900 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border border-amber-300 mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>TRIẾT LÝ GIÁO DỤC TẠI LỚP VẼ SỐ KHÔNG</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-heading font-black text-charcoal-900 tracking-tight leading-snug sm:leading-tight mb-3">
            Bé Học Vẽ – Ba Mẹ Đừng Chỉ Nhìn Bức Tranh, Hãy Nhìn Sự Tiến Bộ Của Con!
          </h2>
          <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
            Rất nhiều học viên yêu thích hội họa nhưng nhanh chán vì phải học theo chương trình chung rập khuôn. Tại Số Không, mỗi học viên được kiểm tra năng khiếu, xây dựng giáo án riêng và theo đuổi tôn chỉ: <strong>"{STUDIO_BRAND.manifesto}"</strong>.
          </p>
        </div>

        {/* 8 Verified Mediums Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {STUDIO_MEDIUMS.map((m, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 bg-white text-charcoal-800 text-xs font-bold px-3 py-1.5 rounded-full border border-amber-200 shadow-2xs"
            >
              <span>{m.icon}</span>
              <span>{m.label}</span>
            </span>
          ))}
        </div>

        {/* 2-Column Comparison & Benefits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          
          {/* ================= COLUMN 1: LỚP TRẺ EM (4–15 TUỔI) ================= */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-200 shadow-[0_8px_30px_rgba(251,191,36,0.1)] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/50 rounded-bl-full pointer-events-none -z-0" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-amber-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-amber-400/90 text-charcoal-900 flex items-center justify-center font-black text-xl shadow-sm border border-charcoal-900">
                    🎨
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
                      Lớp Vẽ Trẻ Em (4 – 15 Tuổi)
                    </span>
                    <h3 className="text-xl sm:text-2xl font-heading font-black text-charcoal-900">
                      Học Mà Chơi – Phát Triển Toàn Diện
                    </h3>
                  </div>
                </div>
                <span className="hidden sm:inline-block text-xs font-extrabold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  3 Cấp độ
                </span>
              </div>

              <div className="space-y-4">
                <div className="group p-4 sm:p-5 rounded-2xl bg-amber-50/60 hover:bg-amber-50 border border-amber-200/80 transition-all duration-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-400 text-charcoal-900 flex items-center justify-center flex-shrink-0 shadow-sm border border-amber-500">
                      <Brain className="w-5 h-5 text-charcoal-900" />
                    </div>
                    <div>
                      <h4 className="text-base font-heading font-bold text-charcoal-900 mb-1">
                        Rời xa màn hình điện thoại – Rèn tập trung &amp; kiên nhẫn
                      </h4>
                      <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                        Thay vì dành nhiều giờ trước điện thoại và TV, con được đắm mình trong màu sắc, rèn sự tỉ mỉ, trí tưởng tượng và biết cách biểu đạt cảm xúc cá nhân.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group p-4 sm:p-5 rounded-2xl bg-amber-50/60 hover:bg-amber-50 border border-amber-200/80 transition-all duration-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-400 text-charcoal-900 flex items-center justify-center flex-shrink-0 shadow-sm border border-amber-500">
                      <UserCheck className="w-5 h-5 text-charcoal-900" />
                    </div>
                    <div>
                      <h4 className="text-base font-heading font-bold text-charcoal-900 mb-1">
                        Không vẽ hộ – Không dựng hình hộ – Không pha màu hộ
                      </h4>
                      <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                        Giáo viên tốt nghiệp các trường Mỹ thuật – Thiết kế đồng hành như người bạn, hướng dẫn sát sao từng bước để 100% tác phẩm là do chính tay con sáng tạo.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group p-4 sm:p-5 rounded-2xl bg-amber-50/60 hover:bg-amber-50 border border-amber-200/80 transition-all duration-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-400 text-charcoal-900 flex items-center justify-center flex-shrink-0 shadow-sm border border-amber-500">
                      <Award className="w-5 h-5 text-charcoal-900" />
                    </div>
                    <div>
                      <h4 className="text-base font-heading font-bold text-charcoal-900 mb-1">
                        Đánh giá định kỳ &amp; Triển lãm tranh cuối khóa
                      </h4>
                      <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                        Cuối mỗi khóa, con sở hữu bộ sưu tập tác phẩm đa chất liệu và tự tin trưng bày, thuyết trình ý tưởng tại Triển lãm tranh như một "họa sĩ nhí" thực thụ.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-amber-100 flex items-center justify-between">
              <span className="text-xs text-charcoal-600 font-medium">
                Học phí đã bao gồm dụng cụ &amp; vật liệu học tập
              </span>
              <button
                onClick={onNavigateKids}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-black text-amber-900 hover:text-charcoal-900 transition-colors group"
              >
                <span>Xem chi tiết 3 Cấp độ</span>
                <ArrowRight className="w-4 h-4 text-amber-700 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* ================= COLUMN 2: MỌI LỨA TUỔI / NGƯỜI LỚN & ONLINE ================= */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-stone-300 shadow-[0_8px_30px_rgba(40,40,40,0.06)] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-stone-100 rounded-bl-full pointer-events-none -z-0" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-stone-200">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-charcoal-900 text-amber-300 flex items-center justify-center font-black text-xl shadow-sm border border-stone-700">
                    🖌️
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-stone-600 uppercase tracking-wider block">
                      Mọi Lứa Tuổi (16+) &amp; Lớp Online
                    </span>
                    <h3 className="text-xl sm:text-2xl font-heading font-black text-charcoal-900">
                      Ai Cũng Vẽ Được Khi Đúng Phương Pháp
                    </h3>
                  </div>
                </div>
                <span className="hidden sm:inline-block text-xs font-extrabold text-charcoal-900 bg-stone-100 px-3 py-1 rounded-full border border-stone-300">
                  Trực tiếp / Online
                </span>
              </div>

              <div className="space-y-4">
                <div className="group p-4 sm:p-5 rounded-2xl bg-stone-50 hover:bg-amber-50/40 border border-stone-200/90 transition-all duration-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-charcoal-900 text-amber-300 flex items-center justify-center flex-shrink-0 shadow-sm border border-stone-700">
                      <Calendar className="w-5 h-5 text-amber-300" />
                    </div>
                    <div>
                      <h4 className="text-base font-heading font-bold text-charcoal-900 mb-1">
                        Lịch học linh hoạt đa dạng – Dễ sắp xếp ca chiều &amp; tối
                      </h4>
                      <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                        Mở ca linh hoạt từ Thứ 3 đến Chủ Nhật (Chiều 14h30–16h30, 17h00–19h00; Tối 19h00–21h00 và Sáng cuối tuần). Hỗ trợ sắp xếp học bù thuận tiện khi bận việc.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group p-4 sm:p-5 rounded-2xl bg-stone-50 hover:bg-amber-50/40 border border-stone-200/90 transition-all duration-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-charcoal-900 text-amber-300 flex items-center justify-center flex-shrink-0 shadow-sm border border-stone-700">
                      <Palette className="w-5 h-5 text-amber-300" />
                    </div>
                    <div>
                      <h4 className="text-base font-heading font-bold text-charcoal-900 mb-1">
                        Lộ trình cá nhân từ số 0 – Chọn chất liệu bạn yêu thích
                      </h4>
                      <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                        Hướng dẫn từng bước từ cầm bút, phác thảo, phối màu đến hoàn thiện tranh trên Acrylic, Màu nước, Chì phác thảo, Thiết kế thời trang hay Digital Painting.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group p-4 sm:p-5 rounded-2xl bg-stone-50 hover:bg-amber-50/40 border border-stone-200/90 transition-all duration-200">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-charcoal-900 text-amber-300 flex items-center justify-center flex-shrink-0 shadow-sm border border-stone-700">
                      <Laptop className="w-5 h-5 text-amber-300" />
                    </div>
                    <div>
                      <h4 className="text-base font-heading font-bold text-charcoal-900 mb-1">
                        Học trực tiếp tại 5 cơ sở hoặc Lớp Online mọi nơi
                      </h4>
                      <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                        Học viên tại Hà Nội &amp; Hải Phòng học trực tiếp tại xưởng đầy đủ họa cụ; học viên ở tỉnh thành khác có thể theo học lớp Online kèm sát trực tiếp cùng giáo viên.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-stone-200 flex items-center justify-between">
              <span className="text-xs text-stone-600 font-medium">
                Phù hợp cho người mới chưa từng cầm cọ
              </span>
              <button
                onClick={onNavigateAdults}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-black text-charcoal-900 hover:text-amber-800 transition-colors group"
              >
                <span>Xem chi tiết lớp Người Lớn</span>
                <ArrowRight className="w-4 h-4 text-charcoal-900 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>

        {/* Global Assurance Callout */}
        <div className="mt-10 sm:mt-12 bg-white rounded-2xl p-5 sm:p-6 border-2 border-stone-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h5 className="text-sm sm:text-base font-heading font-bold text-charcoal-900">
                {STUDIO_BRAND.promise} • Ưu đãi học phí lên đến {STUDIO_BRAND.promoDiscount}
              </h5>
              <p className="text-xs text-charcoal-600">
                Tặng buổi học thử miễn phí + Kiểm tra năng khiếu &amp; tư vấn lộ trình phù hợp trước khi đăng ký chính thức.
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenTrialModal && onOpenTrialModal()}
            className="w-full sm:w-auto px-5 py-2.5 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-xs sm:text-sm rounded-xl border-2 border-charcoal-900 shadow-[2px_2px_0px_#18181B] hover:shadow-[3px_3px_0px_#18181B] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex-shrink-0 text-center"
          >
            Đăng ký học thử 0đ ngay
          </button>
        </div>
      </div>
    </section>
  );
};
