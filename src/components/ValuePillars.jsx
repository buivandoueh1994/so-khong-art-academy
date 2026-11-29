import React from 'react';
import { GraduationCap, Palette, Sprout, CalendarCheck, Home } from 'lucide-react';

export const ValuePillars = () => {
  const pillars = [
    {
      icon: GraduationCap,
      title: 'Bắt đầu từ số 0',
      subtitle: 'Không cần năng khiếu',
      accent: 'bg-amber-100 text-amber-900 border-amber-300',
      iconColor: 'text-amber-700',
    },
    {
      icon: Palette,
      title: '100% Không vẽ hộ',
      subtitle: 'Giáo viên Mỹ thuật kèm 1:1',
      accent: 'bg-yellow-100 text-yellow-900 border-yellow-300',
      iconColor: 'text-yellow-700',
    },
    {
      icon: Sprout,
      title: 'Lộ trình cá nhân',
      subtitle: 'Test năng khiếu miễn phí',
      accent: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      iconColor: 'text-emerald-700',
    },
    {
      icon: CalendarCheck,
      title: 'Lịch học linh hoạt',
      subtitle: 'Thứ 3 – CN & Lớp Online',
      accent: 'bg-orange-100 text-orange-900 border-orange-300',
      iconColor: 'text-orange-700',
    },
    {
      icon: Home,
      title: 'Bao trọn họa cụ',
      subtitle: 'Không phát sinh chi phí',
      accent: 'bg-amber-50 text-amber-950 border-amber-300',
      iconColor: 'text-amber-800',
    },
  ];

  return (
    <section className="py-7 sm:py-9 bg-white border-y border-amber-100/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group bg-[#FFFDF9] rounded-2xl p-3.5 sm:p-4 border border-amber-200/80 hover:border-zinc-900 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_#18181B] flex items-center gap-3"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border ${item.accent}`}
                >
                  <Icon className={`w-5 h-5 ${item.iconColor}`} />
                </div>
                <div className="min-w-0">
                  <h4 className="font-heading font-extrabold text-xs sm:text-sm text-charcoal-900 leading-tight truncate">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-charcoal-600 leading-snug mt-0.5 truncate">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
