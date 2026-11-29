import React from 'react';
import { Building2, Users, Palette, Award, ShieldCheck } from 'lucide-react';
import { STUDIO_BRAND } from '../data/studioData';

export const StatsScaleSection = () => {
  const stats = [
    {
      icon: Building2,
      number: '05',
      title: 'Cơ Sở Chính Thức',
      description: '3 CS Hà Nội & 2 CS Hải Phòng',
      accent: 'text-amber-600 bg-amber-100 border-amber-300',
    },
    {
      icon: Users,
      number: STUDIO_BRAND.fbFollowers,
      title: 'Cộng Đồng Fanpage',
      description: 'Phụ huynh & học viên theo dõi',
      accent: 'text-yellow-700 bg-yellow-100 border-yellow-300',
    },
    {
      icon: Palette,
      number: '08+',
      title: 'Chất Liệu & Bộ Môn',
      description: 'Acrylic, Màu nước, Chì, Digital...',
      accent: 'text-emerald-700 bg-emerald-100 border-emerald-300',
    },
    {
      icon: Award,
      number: '100%',
      title: 'GV Mỹ Thuật',
      description: 'Chuyên ngành Mỹ thuật & Sư phạm',
      accent: 'text-amber-800 bg-amber-100 border-amber-300',
    },
    {
      icon: ShieldCheck,
      number: '3 KHÔNG',
      title: 'Tôn Chỉ Độc Bản',
      description: 'Không vẽ, dựng hình, pha màu hộ',
      accent: 'text-orange-700 bg-orange-100 border-orange-300',
    },
  ];

  return (
    <section className="py-12 lg:py-16 bg-gradient-to-b from-white via-amber-50/40 to-white relative overflow-hidden border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-charcoal-900 leading-tight">
            Con số tạo nên sự an tâm tại{' '}
            <span className="text-[#D1089E] underline decoration-amber-400 decoration-wavy">
              Lớp Vẽ Số Không
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-stone-200/90 hover:border-zinc-900 transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#18181B] flex flex-col items-center text-center group"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2.5 border ${item.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-heading font-black text-2xl sm:text-3xl text-charcoal-900 tracking-tight leading-none mb-1">
                  {item.number}
                </div>
                <div className="text-xs sm:text-sm font-bold text-charcoal-800 font-heading mb-1">
                  {item.title}
                </div>
                <p className="text-[11px] text-charcoal-600 leading-snug">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
