import React from 'react';
import { Building2, Users, Palette, Award, ShieldCheck, Sparkles } from 'lucide-react';
import { SparkleDoodle } from './Doodles';
import { STUDIO_BRAND } from '../data/studioData';

export const StatsScaleSection = () => {
  const stats = [
    {
      icon: Building2,
      number: '05',
      title: 'Cơ Sở Chính Thức',
      description: '3 cơ sở tại Hà Nội (Thanh Xuân, Yên Hòa Cầu Giấy, Mỹ Đình) & 2 cơ sở tại Hải Phòng (Lê Chân, Ngô Quyền).',
      accent: 'text-amber-600 bg-amber-100 border-amber-300',
    },
    {
      icon: Users,
      number: STUDIO_BRAND.fbFollowers,
      title: 'Cộng Đồng Theo Dõi',
      description: 'Hơn 12.000 phụ huynh & học viên theo dõi, tương tác thường xuyên trên Fanpage Lớp vẽ số không.',
      accent: 'text-yellow-700 bg-yellow-100 border-yellow-300',
    },
    {
      icon: Palette,
      number: '08+',
      title: 'Chất Liệu & Bộ Môn',
      description: 'Acrylic trên toan, Màu nước, Sáp dầu, Vẽ chì, Truyện tranh, Thiết kế thời trang, Trang trí & Digital Painting.',
      accent: 'text-emerald-700 bg-emerald-100 border-emerald-300',
    },
    {
      icon: Award,
      number: '100%',
      title: 'GV Chuyên Ngành Mỹ Thuật',
      description: 'Đội ngũ giáo viên tốt nghiệp chuyên ngành Mỹ thuật, Thiết kế & Sư phạm, thấu hiểu tâm lý từng lứa tuổi.',
      accent: 'text-amber-800 bg-amber-100 border-amber-300',
    },
    {
      icon: ShieldCheck,
      number: '3 KHÔNG',
      title: 'Tôn Chỉ Độc Bản',
      description: 'Không vẽ hộ – Không dựng hình hộ – Không pha màu hộ. Tôn trọng 100% nét vẽ tự nhiên của học viên.',
      accent: 'text-orange-700 bg-orange-100 border-orange-300',
    },
  ];

  const highlights = [
    {
      title: 'Bao Trọn Dụng Cụ & Vật Liệu',
      desc: 'Học phí đã bao gồm toàn bộ họa cụ, giấy mỹ thuật, toan canvas, màu vẽ và tạp dề — phụ huynh không phải mua sắm thêm.',
    },
    {
      title: 'Giáo Án May Đo Sau Bài Test',
      desc: 'Đánh giá nét vẽ, bố cục, cảm thụ màu sắc và sở thích ngay buổi học thử để thiết kế lộ trình riêng cho từng bạn.',
    },
    {
      title: 'Triển Lãm Tranh Cuối Khóa',
      desc: 'Mỗi khóa học kết thúc bằng bộ sưu tập tác phẩm hoàn chỉnh và hoạt động triển lãm giúp con tự tin thuyết trình trước đám đông.',
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-b from-white via-amber-50/40 to-white relative overflow-hidden border-b border-amber-100">
      <div className="absolute top-10 right-10 opacity-30 pointer-events-none hidden lg:block">
        <SparkleDoodle className="w-12 h-12 text-amber-500 animate-wiggle" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-charcoal-900 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Hệ Thống Lớp Vẽ Số Không • Hà Nội &amp; Hải Phòng
          </div>

          <h2 className="text-2xl sm:text-4xl font-heading font-black tracking-tight text-charcoal-900 leading-tight">
            Mỹ Thuật Phát Triển Tư Duy <br className="hidden sm:block" />
            <span className="text-amber-700 underline decoration-amber-400 decoration-wavy">
              Ươm Mầm Tài Năng Hội Họa
            </span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-charcoal-600 leading-relaxed">
            Không gian nghệ thuật tràn đầy cảm hứng nơi mỗi buổi học là một kỷ niệm vui — hỗ trợ cả lớp học trực tiếp tại 5 cơ sở và lớp học Online linh hoạt.
          </p>
        </div>

        {/* 5 Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-5 mb-14">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-stone-200/90 hover:border-charcoal-900 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[5px_5px_0px_0px_#18181B] flex flex-col items-center text-center group"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 border ${item.accent} transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                  <Icon className="w-6 h-6" />
                </div>

                <div className="font-heading font-black text-2xl sm:text-3xl text-charcoal-900 tracking-tight leading-none mb-1">
                  {item.number}
                </div>

                <div className="text-xs sm:text-sm font-bold text-amber-800 font-heading mb-2">
                  {item.title}
                </div>

                <p className="text-[11px] text-charcoal-600 leading-relaxed mt-auto">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Studio Highlights & Real Moment Banner */}
        <div className="bg-stone-900 text-stone-100 rounded-3xl lg:rounded-[36px] p-8 sm:p-10 border-2 border-charcoal-900 shadow-[8px_8px_0px_0px_#FACC15] relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-brand-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Narrative + Studio Photo */}
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block bg-brand-400 text-charcoal-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Xưởng Nghệ Thuật Thực Thụ
              </span>

              <h3 className="text-2xl sm:text-3xl font-heading font-black text-white leading-tight">
                Con thích vẽ nhưng học mãi chưa tiến bộ?
              </h3>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Tại <strong className="text-amber-300">Lớp Vẽ Số Không</strong>, chúng tôi không ép con chép tranh rập khuôn. Giáo viên đánh giá đúng điểm mạnh từng bạn, hướng dẫn tỉ mỉ để con tự tin dựng hình, tự pha màu và hoàn thành trọn vẹn tác phẩm mang dấu ấn cá nhân.
              </p>

              <div className="pt-1 flex items-center gap-2.5 text-xs text-brand-300">
                <ShieldCheck className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span>Tặng 01 buổi học thử miễn phí + Kiểm tra năng khiếu ban đầu</span>
              </div>
            </div>

            {/* Right 3 Feature Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlights.map((h, i) => (
                <div
                  key={i}
                  className="bg-stone-800/90 rounded-2xl p-4 sm:p-5 border border-stone-700 hover:border-amber-400 transition-colors flex flex-col justify-between"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-400 text-charcoal-900 font-bold text-xs flex items-center justify-center mb-3">
                    0{i + 1}
                  </div>
                  <h4 className="font-heading font-bold text-sm text-white mb-1.5 leading-snug">
                    {h.title}
                  </h4>
                  <p className="text-[11px] text-stone-300 leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
