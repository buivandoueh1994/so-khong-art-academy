import React, { useState } from 'react';
import { ArrowDoodle, UnderlineDoodle } from './Doodles';
import { ClipboardList, Target, BookOpenCheck, LineChart, Flag, Check, ArrowRight, Sparkles } from 'lucide-react';
import { KIDS_LEVELS } from '../data/studioData';

export const RoadmapSection = ({ onOpenTrialModal }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: 1,
      title: 'Học thử & Test năng khiếu',
      subtitle: 'Miễn phí 0đ',
      icon: ClipboardList,
      bullets: [
        'Quan sát nét vẽ, màu sắc & sở thích riêng',
        'Học thử miễn phí – hài lòng mới đăng ký',
      ],
      tag: 'Buổi trải nghiệm 0đ',
      color: 'from-amber-100 to-yellow-50',
      borderColor: 'border-amber-300',
    },
    {
      step: 2,
      title: 'Thiết kế lộ trình riêng',
      subtitle: 'Không học rập khuôn',
      icon: Target,
      bullets: [
        'Xếp đúng cấp độ 4–6t, 7–11t, 12–15t hoặc 16+',
        'Chọn chất liệu yêu thích & giáo án may đo 1:1',
      ],
      tag: 'Cá nhân hóa 1:1',
      color: 'from-yellow-100 to-amber-50',
      borderColor: 'border-yellow-400',
    },
    {
      step: 3,
      title: 'Thực hành "3 Không"',
      subtitle: 'Tự tay sáng tạo',
      icon: BookOpenCheck,
      bullets: [
        'Không vẽ hộ – Không dựng hình hộ – Không pha màu hộ',
        'Bao trọn 100% dụng cụ & vật liệu học tập',
      ],
      tag: 'Phát triển tư duy thật',
      color: 'from-amber-200/60 to-yellow-100',
      borderColor: 'border-amber-400',
    },
    {
      step: 4,
      title: 'Đánh giá từng chặng',
      subtitle: 'Theo sát tiến bộ',
      icon: LineChart,
      bullets: [
        'Đánh giá định kỳ sau từng giai đoạn màu & nét',
        'Rèn sự tự tin, tập trung & thuyết trình tranh',
      ],
      tag: 'Minh bạch & Sát sao',
      color: 'from-yellow-100 to-orange-50',
      borderColor: 'border-amber-300',
    },
    {
      step: 5,
      title: 'Triển lãm cuối khóa',
      subtitle: 'Khoe tác phẩm để đời',
      icon: Flag,
      bullets: [
        'Sở hữu bộ sưu tập tranh đa chất liệu hoàn chỉnh',
        'Trưng bày tác phẩm tại Triển lãm tranh cuối khóa',
      ],
      tag: 'Triển lãm cuối khóa',
      color: 'from-amber-100 to-emerald-50',
      borderColor: 'border-amber-400',
    },
  ];

  const shortLevelDesc = {
    '4-6': 'Khám phá sắc màu, vui chơi cùng nghệ thuật và luyện nét cơ bản.',
    '7-11': 'Làm chủ kỹ năng dựng hình, hòa sắc với nhiều chất liệu & phong cách.',
    '12-15': 'Định hình phong cách riêng, chinh phục kỹ thuật hội họa chuyên sâu.',
  };

  return (
    <section id="lo-trinh" className="py-14 lg:py-18 bg-[#FFFDF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Compact Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-amber-100 text-charcoal-900 text-xs font-bold px-3 py-1 rounded-full border border-amber-300 uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Lộ Trình "Thành Họa Sĩ"
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-charcoal-900 leading-tight">
              Lộ trình phát triển riêng biệt{' '}
              <span className="relative inline-block text-[#D1089E]">
                cho từng học viên
                <UnderlineDoodle className="absolute -bottom-2 left-0 w-full text-amber-400" />
              </span>
            </h2>
          </div>

          <button
            onClick={onOpenTrialModal}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-3 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-xs sm:text-sm rounded-2xl border-2 border-zinc-900 shadow-[3px_3px_0px_0px_#18181B] hover:-translate-y-0.5 transition-all"
          >
            <span>Test năng khiếu miễn phí</span>
            <ArrowRight className="w-4 h-4 text-charcoal-900" />
          </button>
        </div>

        {/* 3 Official Kids Levels (Short & Friendly) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-8">
          {KIDS_LEVELS.map((lvl) => (
            <div
              key={lvl.id}
              className="bg-white rounded-2xl p-4 border-2 border-amber-200/90 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-black uppercase tracking-wider bg-amber-400 text-charcoal-900 px-2.5 py-0.5 rounded-full border border-zinc-900">
                  {lvl.levelCode}: {lvl.name}
                </span>
                <span className="text-xs font-bold text-amber-800">{lvl.age}</span>
              </div>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                {shortLevelDesc[lvl.id] || lvl.description}
              </p>
            </div>
          ))}
        </div>

        {/* 5-Step Desktop Timeline */}
        <div className="hidden lg:grid grid-cols-5 gap-3.5 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = activeStep === idx;
            return (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`group cursor-pointer relative bg-white rounded-2xl p-4 border-2 transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'border-zinc-900 shadow-[4px_4px_0px_0px_#18181B] -translate-y-1'
                    : 'border-amber-200/90 hover:border-zinc-900 hover:-translate-y-0.5'
                }`}
              >
                {idx < steps.length - 1 && (
                  <div className="absolute -right-3 top-8 z-20 pointer-events-none text-charcoal-700">
                    <ArrowDoodle className="w-5 h-4" />
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-7 h-7 rounded-full bg-amber-400 text-charcoal-900 font-heading font-black text-xs flex items-center justify-center border-2 border-zinc-900">
                      {item.step}
                    </div>
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.color} border ${item.borderColor} flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-charcoal-900" />
                    </div>
                  </div>

                  <h3 className="font-heading font-black text-sm text-charcoal-900 mb-0.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-amber-700 mb-2.5 font-hand">
                    {item.subtitle}
                  </p>

                  <ul className="space-y-1.5 text-[11px] text-charcoal-700 leading-snug">
                    {item.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-amber-600 mt-0.5 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Compact Vertical Stepper */}
        <div className="lg:hidden space-y-3">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-4 border-2 border-amber-200/90 shadow-xs relative pl-12"
            >
              <div className="absolute left-3.5 top-4 w-7 h-7 rounded-full bg-amber-400 text-charcoal-900 font-heading font-black text-xs flex items-center justify-center border-2 border-zinc-900">
                {item.step}
              </div>
              <h3 className="font-heading font-black text-sm text-charcoal-900 mb-1">
                {item.title} <span className="font-hand text-amber-700 font-normal">• {item.subtitle}</span>
              </h3>
              <ul className="space-y-1 text-xs text-charcoal-700">
                {item.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
