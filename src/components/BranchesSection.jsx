import React, { useState } from 'react';
import { MapPin, Phone, Clock, ExternalLink, Sparkles, Building2, Laptop, Calendar } from 'lucide-react';
import { STUDIO_BRANCHES, STUDIO_BRAND, STUDIO_SCHEDULES } from '../data/studioData';

export const BranchesSection = ({ onSelectBranchForTrial }) => {
  const [cityFilter, setCityFilter] = useState('all'); // 'all' | 'hanoi' | 'haiphong'

  const filteredBranches =
    cityFilter === 'all'
      ? STUDIO_BRANCHES
      : STUDIO_BRANCHES.filter((b) => b.cityKey === cityFilter);

  return (
    <section id="co-so" className="py-16 lg:py-20 bg-[#FFFDF7] border-y border-amber-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-charcoal-900 text-xs font-bold px-3.5 py-1 rounded-full border border-amber-300 uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5 text-amber-600" />
            Hệ Thống 05 Cơ Sở Chính Thức
          </div>
          <h2 className="text-2xl sm:text-4xl font-heading font-black tracking-tight text-charcoal-900">
            Địa Chỉ &amp; Hotline Lớp Vẽ Số Không
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600 leading-relaxed">
            03 cơ sở tại <strong>Hà Nội</strong>, 02 cơ sở tại <strong>Hải Phòng</strong> cùng hệ thống <strong>Lớp Online</strong> tương tác trực tiếp cùng giáo viên.
          </p>

          {/* City Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setCityFilter('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                cityFilter === 'all'
                  ? 'bg-charcoal-900 text-white shadow-sm'
                  : 'bg-white text-charcoal-700 hover:bg-amber-50 border border-amber-200'
              }`}
            >
              Tất cả (05 cơ sở)
            </button>
            <button
              onClick={() => setCityFilter('hanoi')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                cityFilter === 'hanoi'
                  ? 'bg-brand-400 text-charcoal-900 border-2 border-charcoal-900 shadow-[2px_2px_0px_#18181B]'
                  : 'bg-white text-charcoal-700 hover:bg-amber-50 border border-amber-200'
              }`}
            >
              📍 Hà Nội (03 cơ sở)
            </button>
            <button
              onClick={() => setCityFilter('haiphong')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                cityFilter === 'haiphong'
                  ? 'bg-brand-400 text-charcoal-900 border-2 border-charcoal-900 shadow-[2px_2px_0px_#18181B]'
                  : 'bg-white text-charcoal-700 hover:bg-amber-50 border border-amber-200'
              }`}
            >
              ⚓ Hải Phòng (02 cơ sở)
            </button>
          </div>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {filteredBranches.map((branch) => (
            <div
              key={branch.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-amber-200/90 hover:border-charcoal-900 transition-all duration-300 hover:shadow-[4px_4px_0px_0px_#18181B] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 bg-amber-100 text-charcoal-900 text-xs font-black px-2.5 py-1 rounded-full border border-amber-300">
                    {branch.code} • {branch.city}
                  </span>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 hover:text-charcoal-900 underline decoration-amber-300 underline-offset-2"
                  >
                    <span>Bản đồ</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <h3 className="font-heading font-black text-lg text-charcoal-900 mb-2">
                  {branch.name}
                </h3>

                <div className="space-y-2 text-xs sm:text-sm text-charcoal-700 mb-5">
                  <p className="flex items-start gap-2 leading-snug">
                    <MapPin className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>{branch.address}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>
                      Hotline:{' '}
                      <a
                        href={`tel:${branch.hotlineTel}`}
                        className="font-extrabold text-charcoal-900 hover:text-amber-700 underline decoration-amber-300"
                      >
                        {branch.hotlineDisplay}
                      </a>
                    </span>
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-amber-100 flex items-center gap-2">
                <button
                  onClick={() => onSelectBranchForTrial && onSelectBranchForTrial(branch.id)}
                  className="flex-1 py-2.5 px-3 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-xs rounded-xl border-2 border-charcoal-900 shadow-[2px_2px_0px_#18181B] hover:-translate-y-0.5 transition-all text-center"
                >
                  Đăng ký học thử tại đây
                </button>
                <a
                  href={`tel:${branch.hotlineTel}`}
                  className="py-2.5 px-3 bg-stone-100 hover:bg-stone-200 text-charcoal-900 font-bold text-xs rounded-xl border border-stone-300 transition-colors flex items-center gap-1"
                  title={`Gọi ${branch.hotlineDisplay}`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Gọi</span>
                </a>
              </div>
            </div>
          ))}

          {/* Online Class Card */}
          <div className="bg-stone-900 text-stone-100 rounded-3xl p-5 sm:p-6 border-2 border-charcoal-900 shadow-[4px_4px_0px_#FACC15] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 bg-brand-400 text-charcoal-900 text-xs font-black px-2.5 py-1 rounded-full">
                  <Laptop className="w-3.5 h-3.5" />
                  LỚP ONLINE
                </span>
                <span className="text-[11px] font-semibold text-amber-300">Toàn quốc</span>
              </div>
              <h3 className="font-heading font-black text-lg text-white mb-2">
                Lớp Vẽ Online Tương Tác Trực Tiếp
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-4">
                Dành cho học viên ở xa hoặc ngoài khu vực Hà Nội – Hải Phòng (Đà Nẵng, Quảng Ninh, Hải Dương...). Giáo viên hướng dẫn trực tiếp từng bước, gửi nhận xét bài vẽ sau mỗi buổi.
              </p>
            </div>
            <div className="pt-3 border-t border-stone-800 flex items-center gap-2">
              <button
                onClick={() => onSelectBranchForTrial && onSelectBranchForTrial('hn-thanhxuan')}
                className="flex-1 py-2.5 px-3 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-xs rounded-xl border border-brand-300 transition-all text-center"
              >
                Tư vấn lớp Online (0đ)
              </button>
              <a
                href={STUDIO_BRAND.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold text-xs rounded-xl border border-stone-700 transition-colors"
              >
                Inbox FB
              </a>
            </div>
          </div>
        </div>

        {/* Verified Schedule Strip */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-amber-200 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <h4 className="font-heading font-black text-sm sm:text-base text-charcoal-900">
                  Khung Giờ Học Linh Hoạt (Thứ 3 – Chủ Nhật)
                </h4>
                <p className="text-xs text-charcoal-600">
                  Phụ huynh &amp; học viên chủ động chọn ca phù hợp, hỗ trợ xếp lịch học bù khi bận.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl px-3 py-2">
                <div className="font-bold text-amber-900 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Ca Sáng (T7 – CN)
                </div>
                <div className="text-charcoal-700 font-semibold mt-0.5">
                  {STUDIO_SCHEDULES.weekendMorning[0].time}
                </div>
              </div>
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl px-3 py-2">
                <div className="font-bold text-amber-900 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Ca Chiều (T3 – CN)
                </div>
                <div className="text-charcoal-700 font-semibold mt-0.5">
                  14:30–16:30 &amp; 17:00–19:00
                </div>
              </div>
              <div className="bg-stone-100 border border-stone-200 rounded-xl px-3 py-2">
                <div className="font-bold text-charcoal-900 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Ca Tối (T3 – T6)
                </div>
                <div className="text-charcoal-700 font-semibold mt-0.5">
                  {STUDIO_SCHEDULES.evening[0].time}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
