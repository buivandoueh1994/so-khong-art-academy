import React, { useState } from 'react';
import { PaletteDoodle, SunDoodle, BrushDoodle, SparkleDoodle, PaintSplashBg } from './Doodles';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { STUDIO_BRAND } from '../data/studioData';

export const HeroSplit = ({ onSelectAudience, onNavigateKids, onNavigateAdults }) => {
  const [activeMobileTab, setActiveMobileTab] = useState('both'); // 'kids' | 'adults' | 'both'

  return (
    <section id="home" className="relative overflow-hidden pt-4 pb-10 lg:pb-14 bg-[#FFFDF9]">
      {/* Background soft ambient warm gradient with GPU layer isolation */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#FDE047_1px,transparent_1px)] [background-size:20px_20px] transform-gpu" />
      
      {/* Decorative doodles */}
      <div className="hidden xl:block absolute top-10 left-10 text-amber-400 opacity-60 pointer-events-none transform-gpu">
        <SparkleDoodle className="w-8 h-8 animate-wiggle" />
      </div>
      <div className="hidden xl:block absolute top-12 right-12 text-amber-500 opacity-50 pointer-events-none transform-gpu">
        <SparkleDoodle className="w-6 h-6" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Verified Brand Headline Ribbon */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-7">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-amber-100/90 text-charcoal-900 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold border border-amber-300 shadow-xs mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>{STUDIO_BRAND.manifesto}</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-heading font-black text-charcoal-900 tracking-tight leading-snug">
            {STUDIO_BRAND.tagline}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
            05 cơ sở trực tiếp tại <strong>Hà Nội &amp; Hải Phòng</strong> + <strong>Lớp Online</strong> • Học phí đã bao gồm toàn bộ họa cụ &amp; vật liệu học tập.
          </p>
        </div>

        {/* Mobile Audience Filter Bar */}
        <div className="lg:hidden flex items-center justify-center mb-5">
          <div className="bg-amber-100/80 p-1 rounded-full flex gap-1 border border-amber-200 max-w-full">
            <button
              onClick={() => setActiveMobileTab('both')}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all whitespace-nowrap ${
                activeMobileTab === 'both'
                  ? 'bg-charcoal-900 text-white shadow-sm'
                  : 'text-charcoal-700 hover:text-charcoal-900'
              }`}
            >
              Xem cả hai
            </button>
            <button
              onClick={() => setActiveMobileTab('kids')}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all whitespace-nowrap ${
                activeMobileTab === 'kids'
                  ? 'bg-amber-400 text-charcoal-900 shadow-sm'
                  : 'text-charcoal-700 hover:text-charcoal-900'
              }`}
            >
              🎨 Bé (4–15t)
            </button>
            <button
              onClick={() => setActiveMobileTab('adults')}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all whitespace-nowrap ${
                activeMobileTab === 'adults'
                  ? 'bg-stone-800 text-amber-200 shadow-sm'
                  : 'text-charcoal-700 hover:text-charcoal-900'
              }`}
            >
              🖌️ Người lớn
            </button>
          </div>
        </div>

        {/* Split Screen Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          
          {/* ================= LEFT COLUMN: TRẺ EM (4–15 TUỔI) ================= */}
          <div
            id="lop-tre-em"
            className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between overflow-hidden border-2 border-amber-300 bg-gradient-to-br from-amber-50/95 via-yellow-50/50 to-white shadow-[0_12px_32px_rgba(251,191,36,0.14)] ${
              activeMobileTab === 'adults' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <PaintSplashBg className="absolute -top-20 -left-20 w-[450px] h-[450px] pointer-events-none -z-0 opacity-80" />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <PaletteDoodle className="w-10 h-10 transform -rotate-6 filter drop-shadow-sm flex-shrink-0" />
                  <div>
                    <span className="inline-block bg-amber-200/90 text-charcoal-900 text-[11px] sm:text-xs font-black px-3 py-1 rounded-full border border-amber-400 uppercase tracking-wider mb-1 shadow-sm">
                      CHƯƠNG TRÌNH TRỌNG TÂM • TRẺ EM (4–15 TUỔI)
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-charcoal-900">
                      LỚP VẼ SỐ KHÔNG
                    </h2>
                  </div>
                </div>
                <SunDoodle className="w-9 h-9 animate-float text-amber-500 hidden sm:block flex-shrink-0" />
              </div>

              <h3 className="text-lg sm:text-xl font-heading font-bold text-charcoal-900 leading-snug mb-2">
                Giúp Con Rời Xa Màn Hình – Khơi Mở Tư Duy Sáng Tạo
              </h3>

              <p className="text-sm text-charcoal-700 leading-relaxed mb-4">
                Kiểm tra năng khiếu &amp; xây dựng lộ trình <strong>3 Cấp độ riêng biệt</strong> (Khởi Động 4–6t, Tăng Tốc 7–11t, Bứt Phá 12–15t). Đa chất liệu: Màu nước, Sáp dầu, Acrylic, Truyện tranh, Thiết kế thời trang &amp; Digital Painting.
              </p>
            </div>

            <div className="relative my-1 sm:my-2 group flex-1 flex flex-col justify-center">
              <div className="relative h-64 sm:h-72 lg:h-80 w-full rounded-2xl overflow-hidden border-2 border-stone-800/10 shadow-md">
                <img
                  src="/assets/hero_kids.jpg"
                  alt="Bé học vẽ sáng tạo tại Lớp Vẽ Số Không"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/65 via-zinc-950/10 to-transparent" />
                
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-amber-200 shadow-sm flex items-center gap-2 transform-gpu">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10B981]" />
                  <span className="text-[11px] sm:text-xs font-bold text-charcoal-900">
                    🎨 Học thử miễn phí – Hài lòng mới đăng ký
                  </span>
                </div>

                <div className="absolute top-3 right-3 bg-amber-400 text-charcoal-900 text-[11px] font-extrabold px-2.5 py-1 rounded-lg border border-zinc-900 shadow-[2px_2px_0px_#18181B]">
                  Ưu đãi đến 25%
                </div>
              </div>
            </div>

            <div className="mt-4 pt-1 space-y-2 relative z-10">
              <button
                onClick={onNavigateKids}
                className="group w-full py-3.5 sm:py-4 px-6 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-sm sm:text-base rounded-2xl border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181B] hover:shadow-[5px_5px_0px_0px_#18181B] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>Xem Lộ Trình "Thành Họa Sĩ" (4–15t)</span>
                <ArrowRight className="w-5 h-5 text-charcoal-900 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center pt-0.5">
                <button
                  onClick={() => onSelectAudience('kids')}
                  className="text-xs font-bold text-charcoal-800 hover:text-charcoal-900 transition-colors inline-flex items-center gap-1.5 underline decoration-amber-400 underline-offset-4"
                >
                  <span>Hoặc Đăng ký học thử &amp; kiểm tra năng khiếu 0đ cho bé</span>
                  <span className="text-amber-600 font-extrabold">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: MỌI LỨA TUỔI / NGƯỜI LỚN & ONLINE ================= */}
          <div
            id="lop-nguoi-lon"
            className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between overflow-hidden border-2 border-stone-200/90 bg-gradient-to-br from-stone-50 via-amber-50/30 to-white shadow-[0_12px_32px_rgba(40,40,40,0.06)] ${
              activeMobileTab === 'kids' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none -z-0" />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <BrushDoodle className="w-10 h-10 transform rotate-6 filter drop-shadow-sm flex-shrink-0 text-stone-700" />
                  <div>
                    <span className="inline-block bg-stone-200 text-charcoal-900 text-[11px] sm:text-xs font-black px-3 py-1 rounded-full border border-stone-300 uppercase tracking-wider mb-1 shadow-sm">
                      MỌI LỨA TUỔI (16+) • TRỰC TIẾP &amp; ONLINE
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-charcoal-900">
                      MỸ THUẬT SỐ KHÔNG
                    </h2>
                  </div>
                </div>
                <div className="hidden sm:block text-stone-400 flex-shrink-0">
                  <Sparkles className="w-8 h-8 text-amber-500" />
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-heading font-bold text-charcoal-900 leading-snug mb-2">
                Vẽ Đẹp Không Cần Năng Khiếu – Bắt Đầu Từ Con Số 0
              </h3>

              <p className="text-sm text-charcoal-700 leading-relaxed mb-4">
                Dành cho sinh viên, người đi làm yêu hội họa hoặc học trực tuyến tại nhà. Kèm 1:1 theo sở thích: <strong>Acrylic trên toan, Màu nước, Vẽ chì phác thảo &amp; Digital Painting</strong> — lịch học ca tối &amp; cuối tuần linh hoạt.
              </p>
            </div>

            <div className="relative my-1 sm:my-2 group flex-1 flex flex-col justify-center">
              <div className="relative h-64 sm:h-72 lg:h-80 w-full rounded-2xl overflow-hidden border-2 border-stone-800/10 shadow-md">
                <img
                  src="/assets/hero_adults.jpg"
                  alt="Không gian học vẽ Mỹ Thuật Số Không cho người lớn"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/65 via-zinc-950/10 to-transparent" />
                
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-stone-200 shadow-sm flex items-center gap-2 transform-gpu">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_6px_#F59E0B]" />
                  <span className="text-[11px] sm:text-xs font-bold text-charcoal-900">
                    🖌️ Bao trọn dụng cụ &amp; vật liệu học tập
                  </span>
                </div>

                <div className="absolute top-3 right-3 bg-stone-900 text-amber-300 text-[11px] font-extrabold px-2.5 py-1 rounded-lg border border-stone-700 shadow-[2px_2px_0px_#3f3f46]">
                  16+ &amp; Online
                </div>
              </div>
            </div>

            <div className="mt-4 pt-1 space-y-2 relative z-10">
              <button
                onClick={onNavigateAdults}
                className="group w-full py-3.5 sm:py-4 px-6 bg-charcoal-900 hover:bg-charcoal-800 text-amber-300 font-heading font-black text-sm sm:text-base rounded-2xl border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#FACC15] hover:shadow-[5px_5px_0px_0px_#FACC15] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>Khám phá Lớp Người Lớn &amp; Online</span>
                <ArrowRight className="w-5 h-5 text-amber-300 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center pt-0.5">
                <button
                  onClick={() => onSelectAudience('adults')}
                  className="text-xs font-bold text-charcoal-700 hover:text-charcoal-900 transition-colors inline-flex items-center gap-1.5 underline decoration-amber-400 underline-offset-4"
                >
                  <span>Hoặc Đăng ký buổi trải nghiệm miễn phí (0đ)</span>
                  <span className="text-amber-600 font-extrabold">→</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
