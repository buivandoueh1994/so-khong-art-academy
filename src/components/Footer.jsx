import React from 'react';
import { BrandStamp } from './Doodles';
import { MapPin, Phone, Mail, Clock, Heart, Building2, ExternalLink, MessageCircle } from 'lucide-react';
import { STUDIO_BRAND, STUDIO_BRANCHES } from '../data/studioData';

export const Footer = ({ onOpenTrialModal }) => {
  const hanoiBranches = STUDIO_BRANCHES.filter((b) => b.cityKey === 'hanoi');
  const hpBranches = STUDIO_BRANCHES.filter((b) => b.cityKey === 'haiphong');

  const branchGroups = [
    { city: 'Hà Nội (03 Cơ Sở)', items: hanoiBranches },
    { city: 'Hải Phòng (02 Cơ Sở)', items: hpBranches },
  ];

  return (
    <footer className="bg-charcoal-900 text-stone-300 pt-16 pb-12 border-t-4 border-amber-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Banner */}
        <div className="bg-charcoal-800 rounded-3xl p-6 sm:p-8 border border-stone-700 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <BrandStamp className="w-14 h-14" />
            </div>
            <div>
              <h3 className="font-heading font-black text-xl text-white">
                {STUDIO_BRAND.promise}
              </h3>
              <p className="text-xs sm:text-sm text-stone-400 mt-0.5">
                Tặng buổi học thử miễn phí + Kiểm tra năng khiếu &amp; Ưu đãi học phí lên đến {STUDIO_BRAND.promoDiscount} tại 05 cơ sở Hà Nội &amp; Hải Phòng.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenTrialModal}
            className="flex-shrink-0 px-6 py-3.5 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-sm rounded-2xl border-2 border-stone-900 shadow-[3px_3px_0px_#FFF] transition-all"
          >
            Đăng ký học thử ngay (0đ)
          </button>
        </div>

        {/* 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <BrandStamp className="w-9 h-9" />
              <div>
                <span className="font-heading font-black text-xl text-white tracking-tight leading-none block">
                  {STUDIO_BRAND.name}
                </span>
                <span className="text-[10px] font-semibold text-amber-300 tracking-wider uppercase">
                  {STUDIO_BRAND.subName} • 5 Cơ Sở
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              {STUDIO_BRAND.tagline}. Trung tâm mỹ thuật dành cho trẻ em từ 4–15 tuổi và mọi lứa tuổi với tôn chỉ <strong className="text-stone-200">{STUDIO_BRAND.manifesto}</strong>.
            </p>

            <div className="pt-2 text-xs space-y-2 text-stone-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span>
                  Hotline chính:{' '}
                  <a href={`tel:${STUDIO_BRAND.hotlineTel}`} className="font-bold text-white hover:text-amber-300">
                    {STUDIO_BRAND.hotlineDisplay}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span>
                  Email:{' '}
                  <a href={`mailto:${STUDIO_BRAND.email}`} className="font-bold text-white hover:text-amber-300">
                    {STUDIO_BRAND.email}
                  </a>
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <span>Chiều 14:30–19:00 (T3–CN) • Tối 19:00–21:00 (T3–T6) • Sáng T7–CN 09:00–11:00</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={STUDIO_BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1877F2] hover:bg-[#1465cc] text-white text-xs font-bold transition-colors"
              >
                <span>Fanpage Facebook ({STUDIO_BRAND.fbFollowers})</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={STUDIO_BRAND.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-charcoal-800 hover:bg-stone-700 text-amber-300 border border-stone-700 text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Nhắn Messenger</span>
              </a>
            </div>
          </div>

          {/* Branches (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-heading font-bold text-sm text-amber-300 uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Hệ thống 05 cơ sở chính thức
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {branchGroups.map((group, i) => (
                <div key={i} className="space-y-3">
                  <span className="text-xs font-black text-white bg-charcoal-800 px-2.5 py-0.5 rounded-md border border-stone-700 inline-block">
                    {group.city}
                  </span>
                  {group.items.map((item) => (
                    <div key={item.id} className="text-xs text-stone-400 space-y-0.5">
                      <strong className="text-stone-200 block">
                        {item.name} —{' '}
                        <a href={`tel:${item.hotlineTel}`} className="text-amber-300 hover:underline">
                          {item.hotlineDisplay}
                        </a>
                      </strong>
                      <p className="flex items-start gap-1 leading-snug">
                        <MapPin className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                        <span>{item.address}</span>
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Quick links & Programs (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-sm text-amber-300 uppercase tracking-wider">
              Chương Trình Đào Tạo
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a href="#/kids" className="hover:text-amber-300 transition-colors">
                  • Cấp 1: Khởi Động (4–6 tuổi)
                </a>
              </li>
              <li>
                <a href="#/kids" className="hover:text-amber-300 transition-colors">
                  • Cấp 2: Tăng Tốc (7–11 tuổi)
                </a>
              </li>
              <li>
                <a href="#/kids" className="hover:text-amber-300 transition-colors">
                  • Cấp 3: Bứt Phá (12–15 tuổi)
                </a>
              </li>
              <li>
                <a href="#/adults" className="hover:text-amber-300 transition-colors">
                  • Mỹ Thuật Mọi Lứa Tuổi (16+) &amp; Lớp Online
                </a>
              </li>
              <li>
                <a href="#/kids" className="hover:text-amber-300 transition-colors">
                  • Màu nước, Sáp dầu, Acrylic, Truyện tranh, Thời trang &amp; Digital
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {STUDIO_BRAND.name} ({STUDIO_BRAND.subName}). Hệ thống 05 cơ sở Hà Nội &amp; Hải Phòng.</p>
          <p className="flex items-center gap-1">
            <span>Ươm mầm tài năng hội họa với tất cả sự tận tâm</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          </p>
        </div>

      </div>
    </footer>
  );
};
