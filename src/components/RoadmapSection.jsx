import React, { useState } from 'react';
import { ArrowDoodle, UnderlineDoodle } from './Doodles';
import { ClipboardList, Target, BookOpenCheck, LineChart, Flag, Check, ArrowRight, Sparkles } from 'lucide-react';
import { KIDS_LEVELS } from '../data/studioData';

export const RoadmapSection = ({ onOpenTrialModal }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: 1,
      title: 'Học thử & Kiểm tra năng khiếu',
      subtitle: 'Đánh giá đúng trình độ',
      icon: ClipboardList,
      bullets: [
        'Quan sát cách cầm bút, nét vẽ, tư duy bố cục và cảm thụ màu sắc',
        'Tìm hiểu sở thích cá nhân của học viên & mong muốn của phụ huynh',
        '100% miễn phí – hài lòng mới đăng ký khóa chính thức'
      ],
      tag: 'Buổi học thử miễn phí (0đ)',
      color: 'from-amber-100 to-yellow-50',
      borderColor: 'border-amber-300'
    },
    {
      step: 2,
      title: 'Xây dựng lộ trình riêng',
      subtitle: 'Không học rập khuôn',
      icon: Target,
      bullets: [
        'Xếp đúng cấp độ: Khởi Động (4–6t), Tăng Tốc (7–11t), Bứt Phá (12–15t) hoặc 16+',
        'Lựa chọn chất liệu phù hợp: Màu nước, Sáp dầu, Acrylic, Chì, Digital...',
        'Thiết kế giáo án may đo bám sát khả năng & tốc độ tiếp thu riêng'
      ],
      tag: 'Cá nhân hóa 1:1',
      color: 'from-yellow-100 to-amber-50',
      borderColor: 'border-yellow-400'
    },
    {
      step: 3,
      title: 'Thực hành chuẩn "3 Không"',
      subtitle: 'Không vẽ hộ – Tự tay sáng tạo',
      icon: BookOpenCheck,
      bullets: [
        'Không vẽ hộ – Không dựng hình hộ – Không pha màu hộ',
        'Giáo viên Mỹ thuật hướng dẫn chia bước dễ hiểu, khơi gợi ý tưởng riêng',
        'Học phí đã bao gồm toàn bộ dụng cụ & vật liệu học tập tại xưởng'
      ],
      tag: 'Phát triển tư duy thật',
      color: 'from-amber-200/60 to-yellow-100',
      borderColor: 'border-amber-400'
    },
    {
      step: 4,
      title: 'Đánh giá giai đoạn',
      subtitle: 'Theo sát từng bước tiến bộ',
      icon: LineChart,
      bullets: [
        'Bài đánh giá tự chọn sau từng giai đoạn học màu, nét & bố cục',
        'Lưu giữ quá trình phát triển và trao đổi sát sao cùng phụ huynh',
        'Rèn kỹ năng mềm: thuyết trình ý tưởng, giao tiếp & làm việc nhóm'
      ],
      tag: 'Minh bạch & Sát sao',
      color: 'from-yellow-100 to-orange-50',
      borderColor: 'border-amber-300'
    },
    {
      step: 5,
      title: 'Triển lãm tranh cuối khóa',
      subtitle: 'Tự tin khoe tác phẩm để đời',
      icon: Flag,
      bullets: [
        'Sở hữu bộ sưu tập tác phẩm đa chất liệu mang đậm dấu ấn cá nhân',
        'Tham gia Triển lãm tranh cuối khóa như một họa sĩ thực thụ',
        'Định hình phong cách riêng và sẵn sàng bứt phá lên cấp độ cao hơn'
      ],
      tag: 'Triển lãm cuối khóa',
      color: 'from-amber-100 to-emerald-50',
      borderColor: 'border-amber-400'
    },
  ];

  return (
    <section id="lo-trinh" className="py-16 lg:py-20 bg-[#FFFDF7] relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 bg-amber-100 text-charcoal-900 text-xs font-bold px-3 py-1 rounded-full border border-amber-300 uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Lộ Trình "Thành Họa Sĩ" Tại Số Không
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-heading font-black tracking-tight text-charcoal-900 leading-tight">
              Lộ trình phát triển riêng biệt <br className="hidden sm:block" />
              <span className="relative inline-block text-amber-600">
                cho từng học viên
                <UnderlineDoodle className="absolute -bottom-2 left-0 w-full text-amber-400" />
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-charcoal-700 leading-relaxed">
              Mỗi học viên có một năng lực và tốc độ phát triển khác nhau. Lớp Vẽ Số Không đánh giá năng lực đầu vào và xây dựng giáo trình riêng từ cơ bản đến nâng cao.
            </p>
          </div>

          <div className="flex-shrink-0">
            <button
              onClick={onOpenTrialModal}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-sm rounded-2xl border-2 border-charcoal-900 shadow-[3px_3px_0px_0px_#18181B] hover:shadow-[4px_4px_0px_0px_#18181B] hover:-translate-y-0.5 transition-all"
            >
              <span>Kiểm tra năng khiếu miễn phí</span>
              <ArrowRight className="w-4 h-4 text-charcoal-900" />
            </button>
          </div>
        </div>

        {/* 3 Official Kids Levels Banner (Verbatim from Facebook Event) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {KIDS_LEVELS.map((lvl) => (
            <div
              key={lvl.id}
              className="bg-white rounded-2xl p-5 border-2 border-amber-200/90 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-black uppercase tracking-wider bg-amber-400 text-charcoal-900 px-2.5 py-0.5 rounded-full border border-charcoal-900">
                    {lvl.levelCode}: {lvl.name}
                  </span>
                  <span className="text-xs font-bold text-amber-800">{lvl.age}</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                  {lvl.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 5-Step Desktop Interactive Timeline Grid */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = activeStep === idx;
            return (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`group cursor-pointer relative bg-white rounded-3xl p-5 border-2 transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'border-charcoal-900 shadow-[5px_5px_0px_0px_#18181B] -translate-y-2'
                    : 'border-amber-200/90 hover:border-charcoal-900 hover:shadow-[3px_3px_0px_0px_#18181B] hover:-translate-y-1'
                }`}
              >
                {idx < steps.length - 1 && (
                  <div className="absolute -right-3.5 top-10 z-20 pointer-events-none text-charcoal-700">
                    <ArrowDoodle className="w-6 h-5" />
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-8 h-8 rounded-full bg-amber-400 text-charcoal-900 font-heading font-black text-sm flex items-center justify-center border-2 border-charcoal-900 shadow-[2px_2px_0px_#18181B]">
                      {item.step}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-charcoal-800 px-2 py-0.5 rounded-full border border-amber-200">
                      Bước {item.step}
                    </span>
                  </div>

                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} border ${item.borderColor} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6 text-charcoal-900" />
                  </div>

                  <h3 className="font-heading font-black text-base text-charcoal-900 mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-amber-700 mb-3 font-hand text-sm">
                    {item.subtitle}
                  </p>

                  <ul className="space-y-1.5 text-[11px] text-charcoal-700 leading-tight">
                    {item.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-amber-600 mt-0.5 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-amber-100">
                  <span className="inline-block text-[10px] font-semibold text-stone-700 bg-amber-50 px-2 py-0.5 rounded-md">
                    {item.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Responsive Vertical Stepper */}
        <div className="lg:hidden space-y-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border-2 border-amber-200/90 shadow-sm relative pl-14"
              >
                <div className="absolute left-4 top-5 w-8 h-8 rounded-full bg-amber-400 text-charcoal-900 font-heading font-black text-sm flex items-center justify-center border-2 border-charcoal-900 shadow-[2px_2px_0px_#18181B]">
                  {item.step}
                </div>

                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-charcoal-800 px-2 py-0.5 rounded-full">
                    Bước 0{item.step}
                  </span>
                  <span className="text-xs font-medium text-stone-700 font-hand text-sm">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="font-heading font-black text-base text-charcoal-900 mb-2 flex items-center gap-2">
                  <Icon className="w-4 h-4 text-amber-700" />
                  {item.title}
                </h3>

                <ul className="space-y-1.5 text-xs text-charcoal-700">
                  {item.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner callout */}
        <div className="mt-10 bg-amber-100/70 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 border-2 border-charcoal-900 flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0px_#18181B]">
              <Sparkles className="w-6 h-6 text-charcoal-900" />
            </div>
            <div>
              <h4 className="font-heading font-black text-base sm:text-lg text-charcoal-900">
                Ba mẹ muốn biết năng khiếu &amp; lộ trình phù hợp nhất cho con?
              </h4>
              <p className="text-xs sm:text-sm text-charcoal-700">
                Đăng ký buổi học thử miễn phí ngay để giáo viên kiểm tra năng khiếu và tư vấn lộ trình may đo 1:1.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenTrialModal}
            className="flex-shrink-0 w-full sm:w-auto px-6 py-3 bg-charcoal-900 hover:bg-charcoal-800 text-amber-300 font-bold text-sm rounded-xl border border-charcoal-900 shadow-sm transition-all"
          >
            Đăng ký học thử ngay (0đ)
          </button>
        </div>

      </div>
    </section>
  );
};
