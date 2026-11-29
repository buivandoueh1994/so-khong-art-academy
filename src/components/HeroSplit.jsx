import React, { useState } from 'react';
import { PaletteDoodle, SunDoodle, BrushDoodle, PaintSplashBg } from './Doodles';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { STUDIO_BRAND } from '../data/studioData';

export const HeroSplit = ({ onSelectAudience, onNavigateKids, onNavigateAdults }) => {
  const [activeMobileTab, setActiveMobileTab] = useState('both'); // 'kids' | 'adults' | 'both'

  return (
    <section id="home" className="relative overflow-hidden pt-4 pb-8 lg:pb-12 bg-[#FFFDF9]">
      <div className="absolute inset-0 pointer-events-none opacity-35 bg-[radial-gradient(#FDE047_1px,transparent_1px)] [background-size:22px_22px] transform-gpu" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact, Friendly Top Intro */}
        <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 bg-amber-100/90 text-charcoal-900 px-3 py-1 rounded-full text-[11px] font-bold border border-amber-300 mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
            <span>{STUDIO_BRAND.manifesto}</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-heading font-black text-charcoal-900 tracking-tight leading-snug">
            {STUDIO_BRAND.tagline}
          </h1>
        </div>

        {/* Mobile Audience Filter Bar */}
        <div className="lg:hidden flex items-center justify-center mb-4">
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

        {/* Split Screen Grid — Visual First & Airy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-7 items-stretch">
          
          {/* ================= LEFT COLUMN: TRẺ EM (4–15 TUỔI) ================= */}
          <div
            id="lop-tre-em"
            className={`relative rounded-3xl p-5 sm:p-7 transition-all duration-300 flex flex-col justify-between overflow-hidden border-2 border-amber-300 bg-gradient-to-br from-amber-50/95 via-yellow-50/40 to-white shadow-[0_12px_32px_rgba(251,191,36,0.12)] ${
              activeMobileTab === 'adults' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <PaintSplashBg className="absolute -top-20 -left-20 w-[420px] h-[420px] pointer-events-none -z-0 opacity-75" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <PaletteDoodle className="w-9 h-9 transform -rotate-6 flex-shrink-0" />
                  <div>
                    <span className="inline-block bg-amber-200/90 text-charcoal-900 text-[10px] sm:text-[11px] font-black px-2.5 py-0.5 rounded-full border border-amber-400 uppercase tracking-wider">
                      Trẻ em • 4 – 15 tuổi
                    </span>
                    <h2 className="text-xl sm:text-2xl font-heading font-black tracking-tight text-charcoal-900 mt-0.5">
                      Lớp Vẽ Sáng Tạo Cho Bé
                    </h2>
                  </div>
                </div>
                <SunDoodle className="w-8 h-8 animate-float text-amber-500 hidden sm:block flex-shrink-0" />
              </div>

              <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed mb-3.5">
                Học mà chơi, rời xa màn hình điện thoại — lộ trình 3 cấp độ riêng, bao trọn họa cụ.
              </p>
            </div>

            {/* Visual Photo Prominent */}
            <div className="relative group flex-1 flex flex-col justify-center">
              <div className="relative h-60 sm:h-72 lg:h-80 w-full rounded-2xl overflow-hidden border-2 border-stone-800/10 shadow-md">
                <img
                  src="/assets/fb/real_kids_group.jpg"
                  alt="Các bé học viên Lớp Vẽ Số Không vui vẻ khoe tác phẩm thực tế tại lớp"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-zinc-950/5 to-transparent" />
                
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-amber-200 shadow-sm flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[11px] font-bold text-charcoal-900">
                    🎨 Học thử miễn phí – Hài lòng mới đăng ký
                  </span>
                </div>

                <div className="absolute top-3 right-3 bg-amber-400 text-charcoal-900 text-[11px] font-extrabold px-2.5 py-1 rounded-lg border border-zinc-900 shadow-[2px_2px_0px_#18181B]">
                  Ưu đãi đến 25%
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 relative z-10">
              <button
                onClick={onNavigateKids}
                className="group w-full py-3.5 px-5 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-sm sm:text-base rounded-2xl border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181B] hover:shadow-[5px_5px_0px_0px_#18181B] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <span>Khám phá lớp Trẻ Em</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-charcoal-900 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center">
                <button
                  onClick={() => onSelectAudience('kids')}
                  className="text-xs font-bold text-charcoal-800 hover:text-charcoal-900 transition-colors inline-flex items-center gap-1 underline decoration-amber-400 underline-offset-4"
                >
                  <span>Đăng ký học thử miễn phí cho bé →</span>
                </button>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: NGƯỜI LỚN & ONLINE ================= */}
          <div
            id="lop-nguoi-lon"
            className={`relative rounded-3xl p-5 sm:p-7 transition-all duration-300 flex flex-col justify-between overflow-hidden border-2 border-stone-200/90 bg-gradient-to-br from-stone-50 via-amber-50/25 to-white shadow-[0_12px_32px_rgba(40,40,40,0.06)] ${
              activeMobileTab === 'kids' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <BrushDoodle className="w-9 h-9 transform rotate-6 flex-shrink-0 text-stone-700" />
                  <div>
                    <span className="inline-block bg-stone-200 text-charcoal-900 text-[10px] sm:text-[11px] font-black px-2.5 py-0.5 rounded-full border border-stone-300 uppercase tracking-wider">
                      Người lớn (16+) &amp; Online
                    </span>
                    <h2 className="text-xl sm:text-2xl font-heading font-black tracking-tight text-charcoal-900 mt-0.5">
                      Mỹ Thuật Từ Con Số 0
                    </h2>
                  </div>
                </div>
                <Sparkles className="w-7 h-7 text-amber-500 hidden sm:block flex-shrink-0" />
              </div>

              <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed mb-3.5">
                Không cần năng khiếu, kèm 1:1 Acrylic, Màu nước, Chì, Digital — ca tối &amp; cuối tuần.
              </p>
            </div>

            {/* Visual Photo Prominent */}
            <div className="relative group flex-1 flex flex-col justify-center">
              <div className="relative h-60 sm:h-72 lg:h-80 w-full rounded-2xl overflow-hidden border-2 border-stone-800/10 shadow-md">
                <img
                  src="/assets/fb/real_adults_easel.jpg"
                  alt="Không gian xưởng vẽ Mỹ Thuật Số Không với giá vẽ và tranh toan thực tế"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-zinc-950/5 to-transparent" />
                
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-stone-200 shadow-sm flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-[11px] font-bold text-charcoal-900">
                    🖌️ Học trực tiếp 5 cơ sở &amp; Lớp Online
                  </span>
                </div>

                <div className="absolute top-3 right-3 bg-stone-900 text-amber-300 text-[11px] font-extrabold px-2.5 py-1 rounded-lg border border-stone-700">
                  16+ &amp; Online
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 relative z-10">
              <button
                onClick={onNavigateAdults}
                className="group w-full py-3.5 px-5 bg-charcoal-900 hover:bg-charcoal-800 text-amber-200 font-heading font-black text-sm sm:text-base rounded-2xl border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#FACC15] hover:shadow-[5px_5px_0px_0px_#FACC15] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <span>Khám phá lớp Người Lớn</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-amber-200 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center">
                <button
                  onClick={() => onSelectAudience('adults')}
                  className="text-xs font-bold text-charcoal-700 hover:text-charcoal-900 transition-colors inline-flex items-center gap-1 underline decoration-amber-400 underline-offset-4"
                >
                  <span>Đăng ký trải nghiệm miễn phí (0đ) →</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
