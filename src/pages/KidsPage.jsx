import React, { useState } from 'react';
import { PaletteDoodle } from '../components/Doodles';
import {
  CheckCircle2, ShieldCheck, Clock, Calendar, Users,
  Heart, ArrowRight, BookOpen, Star, Trophy, Phone
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sendLeadToTelegram } from '../services/telegramService';
import { sendLeadToGoogleSheet, formatBranchName } from '../services/googleSheetService';
import {
  STUDIO_BRAND,
  STUDIO_BRANCHES,
  DEFAULT_BRANCH_ID,
  KIDS_LEVELS,
  STUDIO_MEDIUMS,
} from '../data/studioData';

export const KidsPage = ({ onOpenTrialModal, onNavigateHome }) => {
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('4-6');
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    childAge: '4-6',
    branch: DEFAULT_BRANCH_ID,
    preferredSchedule: 'afternoon-2',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentProgram = KIDS_LEVELS.find((g) => g.id === selectedAgeGroup);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.parentName.trim()) newErrors.parentName = 'Vui lòng nhập tên phụ huynh';
    if (!formData.phone.trim()) newErrors.phone = 'Vui lòng nhập số điện thoại / Zalo';
    else if (!/^(0|84)(3|5|7|8|9)[0-9]{8}$/.test(formData.phone.replace(/[\s.-]/g, ''))) {
      newErrors.phone = 'Số điện thoại không hợp lệ (VD: 0345 717 689)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const levelObj = KIDS_LEVELS.find((g) => g.id === formData.childAge);
    const scheduleMap = {
      'afternoon-1': 'Ca chiều 1 (14:30 – 16:30, T3–CN)',
      'afternoon-2': 'Ca chiều 2 (17:00 – 19:00, T3–CN)',
      'evening': 'Ca tối (19:00 – 21:00, T3–T6)',
      'weekend-morning': 'Ca sáng cuối tuần (09:00 – 11:00, T7–CN)',
      'online': 'Lớp học Online',
    };

    const leadPayload = {
      name: formData.parentName,
      phone: formData.phone,
      course: formData.childAge,
      need: `Lớp Vẽ Trẻ Em - ${levelObj ? levelObj.fullName : formData.childAge}`,
      branch: formData.branch,
      preferredTime: scheduleMap[formData.preferredSchedule] || formData.preferredSchedule,
      source: 'Trang Lớp Vẽ Trẻ Em (Dedicated Page)',
    };

    sendLeadToTelegram(leadPayload);
    sendLeadToGoogleSheet(leadPayload);

    setIsSubmitted(true);
    try {
      confetti({ particleCount: 90, spread: 60, origin: { y: 0.6 } });
    } catch (e) {}
  };

  return (
    <div className="bg-[#FFFDF9] min-h-screen">
      
      {/* Breadcrumb Header */}
      <div className="bg-amber-50/70 border-b border-amber-200/80 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-charcoal-600">
          <button
            onClick={onNavigateHome}
            className="hover:text-charcoal-900 hover:underline font-medium"
          >
            Trang chủ
          </button>
          <span>/</span>
          <span className="font-bold text-amber-900 bg-amber-200/60 px-2 py-0.5 rounded">
            Lớp Vẽ Trẻ Em (4–15 Tuổi)
          </span>
        </div>
      </div>

      {/* Hero Section Chuyên Biệt Cho Lớp Trẻ Em */}
      <section className="relative py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-amber-50/50 via-yellow-50/30 to-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-amber-200 text-charcoal-900 text-xs font-black px-3.5 py-1 rounded-full border border-amber-400 uppercase tracking-wider mb-4 shadow-sm">
                <PaletteDoodle className="w-4 h-4" />
                Lớp Vẽ Sáng Tạo Cho Trẻ Từ 4 – 15 Tuổi
              </div>

              <h1 className="text-3xl sm:text-5xl font-heading font-black text-charcoal-900 tracking-tight leading-tight mb-4">
                Giúp Con Rời Xa Màn Hình – <br />
                <span className="text-amber-600 underline decoration-amber-300 decoration-wavy">
                  Tự Tin Từng Nét Vẽ
                </span>
              </h1>

              <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-6">
                Lộ trình <strong>"Thành họa sĩ"</strong> 3 cấp độ may đo riêng theo độ tuổi &amp; năng lực (Khởi Động 4–6t, Tăng Tốc 7–11t, Bứt Phá 12–15t). Tôn chỉ xuyên suốt tại Số Không: <strong>"{STUDIO_BRAND.manifesto}"</strong> — học phí đã bao gồm toàn bộ dụng cụ &amp; vật liệu học tập.
              </p>

              {/* 4 Trust Checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-charcoal-800 bg-white/80 p-2.5 rounded-xl border border-amber-200 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Đã bao gồm 100% dụng cụ &amp; màu vẽ</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-charcoal-800 bg-white/80 p-2.5 rounded-xl border border-amber-200 shadow-sm">
                  <Users className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Không vẽ hộ – Dựng hình hộ – Pha màu hộ</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-charcoal-800 bg-white/80 p-2.5 rounded-xl border border-amber-200 shadow-sm">
                  <Heart className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>Kiểm tra năng khiếu &amp; giáo án riêng</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-charcoal-800 bg-white/80 p-2.5 rounded-xl border border-amber-200 shadow-sm">
                  <Trophy className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>Triển lãm tranh cuối khóa chuyên nghiệp</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    const el = document.getElementById('form-dang-ky-be');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-4 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-sm sm:text-base rounded-2xl border-2 border-charcoal-900 shadow-[4px_4px_0px_#18181B] hover:shadow-[5px_5px_0px_#18181B] hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  <span>Đăng ký học thử miễn phí (0đ)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${STUDIO_BRAND.hotlineTel}`}
                  className="px-5 py-4 bg-white hover:bg-amber-50 text-charcoal-800 font-bold text-sm rounded-2xl border-2 border-amber-300 flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>Hotline: {STUDIO_BRAND.hotlineDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border-2 border-charcoal-900 shadow-[6px_6px_0px_#18181B] bg-amber-100">
                <img
                  src="/assets/fb/studio_moment.webp"
                  alt="Cô giáo hướng dẫn bé tự tin sáng tạo tại Lớp Vẽ Số Không"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-3.5 rounded-2xl border border-amber-200 shadow-md flex items-center justify-between">
                  <div>
                    <p className="text-xs font-black text-charcoal-900">Học mà chơi – Không áp lực</p>
                    <p className="text-[11px] text-amber-700 font-medium">Ưu đãi học phí lên đến {STUDIO_BRAND.promoDiscount}</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-1 rounded-md">
                    100% Tự vẽ
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Phân Hệ 3 Cấp Độ Chính Thức Từ Facebook */}
      <section className="py-16 bg-white border-y border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
              Lộ Trình "Thành Họa Sĩ" Chuẩn Lớp Vẽ Số Không
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-charcoal-900 mt-2">
              Chương trình may đo theo 3 Cấp độ
            </h2>
            <p className="text-sm text-charcoal-600 mt-2">
              Mỗi bạn nhỏ đều được kiểm tra năng khiếu ban đầu để xếp đúng cấp độ và trải nghiệm đủ 8+ chất liệu &amp; bộ môn sáng tạo.
            </p>

            {/* Mediums badges */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4">
              {STUDIO_MEDIUMS.map((m, idx) => (
                <span key={idx} className="text-[11px] font-bold bg-amber-50 text-charcoal-800 px-2.5 py-1 rounded-full border border-amber-200">
                  {m.icon} {m.label}
                </span>
              ))}
            </div>

            {/* Level Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {KIDS_LEVELS.map((group) => (
                <button
                  key={group.id}
                  onClick={() => setSelectedAgeGroup(group.id)}
                  className={`px-5 py-2.5 rounded-2xl font-heading font-bold text-xs sm:text-sm transition-all border-2 ${
                    selectedAgeGroup === group.id
                      ? 'bg-brand-400 text-charcoal-900 border-charcoal-900 shadow-[3px_3px_0px_#18181B] -translate-y-0.5'
                      : 'bg-stone-50 text-charcoal-700 border-stone-200 hover:bg-amber-50'
                  }`}
                >
                  {group.levelCode}: {group.name} ({group.age})
                </button>
              ))}
            </div>
          </div>

          {/* Age Group Detail Card */}
          {currentProgram && (
            <div className="bg-[#FFFDF9] rounded-3xl border-2 border-charcoal-900 shadow-[6px_6px_0px_#18181B] p-6 sm:p-10 max-w-4xl mx-auto animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-amber-200">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-400 text-charcoal-900">
                      {currentProgram.levelCode} • {currentProgram.age}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-heading font-black text-charcoal-900">
                      {currentProgram.name}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal-600 mt-1.5">
                    {currentProgram.description}
                  </p>
                </div>

                <div className="text-right text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-stone-700">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    <span>{currentProgram.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-stone-700">
                    <Users className="w-3.5 h-3.5 text-amber-600" />
                    <span>{currentProgram.classSize}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-heading font-bold text-sm text-charcoal-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-amber-600" />
                  Nội dung trọng tâm của {currentProgram.levelCode}:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentProgram.curriculum.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-amber-200/90 text-xs text-charcoal-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-amber-100/70 p-4 rounded-2xl border border-amber-300 text-xs sm:text-sm text-amber-950 mb-6">
                <strong>🎯 Kết quả đạt được: </strong>
                <span>{currentProgram.outcome}</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-amber-200">
                <div className="text-xs text-charcoal-600 flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>Tặng buổi học thử miễn phí + Kiểm tra năng khiếu &amp; Ưu đãi đến {STUDIO_BRAND.promoDiscount}</span>
                </div>

                <button
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, childAge: currentProgram.id }));
                    const el = document.getElementById('form-dang-ky-be');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-xs sm:text-sm rounded-xl border-2 border-charcoal-900 shadow-[3px_3px_0px_#18181B]"
                >
                  Đăng ký thử {currentProgram.levelCode} ({currentProgram.age})
                </button>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* Lịch Học Chính Thức (Đồng bộ Fanpage) */}
      <section className="py-16 bg-[#FFFDF7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-heading font-black text-charcoal-900">
              Lịch học linh hoạt đa dạng (Thứ 3 – Chủ Nhật)
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Ba mẹ chủ động chọn ca học phù hợp với thời khóa biểu của con. Hỗ trợ xếp học bù khi bé bận hoặc ốm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-sm">
              <h3 className="font-heading font-black text-base text-charcoal-900 mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-600" />
                Ca Chiều &amp; Cuối Tuần (Thứ 3 – Chủ Nhật)
              </h3>
              <ul className="space-y-2.5 text-xs text-charcoal-700">
                <li className="flex justify-between p-2.5 bg-amber-50/60 rounded-xl">
                  <strong>Ca Sáng (T7 &amp; CN):</strong> <span>09:00 – 11:00</span>
                </li>
                <li className="flex justify-between p-2.5 bg-amber-50/60 rounded-xl">
                  <strong>Ca Chiều 1 (T3 – CN):</strong> <span>14:30 – 16:30</span>
                </li>
                <li className="flex justify-between p-2.5 bg-amber-50/60 rounded-xl">
                  <strong>Ca Chiều 2 (T3 – CN):</strong> <span>17:00 – 19:00</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-sm">
              <h3 className="font-heading font-black text-base text-charcoal-900 mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                Ca Tối Trong Tuần &amp; Lớp Online
              </h3>
              <ul className="space-y-2.5 text-xs text-charcoal-700">
                <li className="flex justify-between p-2.5 bg-amber-50/60 rounded-xl">
                  <strong>Ca Tối (Thứ 3 – Thứ 6):</strong> <span>19:00 – 21:00</span>
                </li>
                <li className="flex justify-between p-2.5 bg-amber-50/60 rounded-xl">
                  <strong>Lớp Online tương tác:</strong> <span>Xếp lịch linh hoạt theo tuần</span>
                </li>
                <li className="p-3 bg-emerald-50 rounded-xl text-emerald-800 text-[11px] leading-relaxed">
                  💡 <em>Học phí đã bao gồm toàn bộ dụng cụ &amp; vật liệu học tập — ba mẹ không cần chuẩn bị thêm đồ vẽ cho bé.</em>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Form Đăng Ký Học Thử Riêng Cho Bé */}
      <section id="form-dang-ky-be" className="py-16 bg-gradient-to-b from-white to-amber-50/70 border-t border-amber-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border-2 border-charcoal-900 shadow-[8px_8px_0px_#18181B] p-6 sm:p-10">
            
            <div className="text-center mb-8">
              <span className="inline-block bg-brand-400 text-charcoal-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                Học Thử Miễn Phí (0đ) • Ưu Đãi Đến {STUDIO_BRAND.promoDiscount}
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-charcoal-900">
                Đăng ký buổi học thử &amp; kiểm tra năng khiếu cho bé
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                {STUDIO_BRAND.promise} Trung tâm chuẩn bị sẵn 100% họa cụ &amp; màu vẽ.
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 border-2 border-emerald-500">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="font-heading font-black text-2xl text-charcoal-900 mb-2">
                  Đã Nhận Yêu Cầu Học Thử Cho Bé!
                </h4>
                <p className="text-xs sm:text-sm text-charcoal-700 max-w-md mx-auto mb-6">
                  Cảm ơn phụ huynh <strong>{formData.parentName}</strong>! Tư vấn viên tại <strong>{formatBranchName(formData.branch)}</strong> sẽ liên hệ lại sớm nhất qua số điện thoại/Zalo <strong>{formData.phone}</strong> để sắp xếp ca học thử cho bé.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 bg-charcoal-900 text-amber-300 font-bold text-xs rounded-xl"
                >
                  Đăng ký thêm cho bé thứ 2
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1">
                    Tên phụ huynh (hoặc tên bé) *
                  </label>
                  <input
                    type="text"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    placeholder="VD: Mẹ bé Minh An (7 tuổi)"
                    className={`w-full px-4 py-3 rounded-xl border-2 text-xs sm:text-sm outline-none ${
                      errors.parentName ? 'border-red-500 bg-red-50' : 'border-stone-300 focus:border-charcoal-900'
                    }`}
                  />
                  {errors.parentName && <p className="text-red-500 text-xs mt-1">{errors.parentName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1">
                    Số điện thoại / Zalo nhận lịch hẹn *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="VD: 0345 717 689"
                    className={`w-full px-4 py-3 rounded-xl border-2 text-xs sm:text-sm outline-none ${
                      errors.phone ? 'border-red-500 bg-red-50' : 'border-stone-300 focus:border-charcoal-900'
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Cấp độ theo độ tuổi của bé *
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {KIDS_LEVELS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, childAge: g.id })}
                        className={`p-2.5 rounded-xl border-2 text-xs font-bold transition-all ${
                          formData.childAge === g.id
                            ? 'border-charcoal-900 bg-amber-200 shadow-[2px_2px_0px_#18181B]'
                            : 'border-stone-200 bg-stone-50 text-charcoal-700'
                        }`}
                      >
                        <div className="text-[10px] text-amber-800">{g.levelCode}</div>
                        <div>{g.age}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-charcoal-800 mb-1">
                      Cơ sở Lớp Vẽ Số Không gần nhà:
                    </label>
                    <select
                      value={formData.branch}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                      className="w-full p-2.5 rounded-xl border-2 border-stone-200 text-xs outline-none bg-stone-50 focus:border-charcoal-900"
                    >
                      {STUDIO_BRANCHES.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.optionLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal-800 mb-1">
                      Khung giờ dự kiến:
                    </label>
                    <select
                      value={formData.preferredSchedule}
                      onChange={(e) => setFormData({ ...formData, preferredSchedule: e.target.value })}
                      className="w-full p-2.5 rounded-xl border-2 border-stone-200 text-xs outline-none bg-stone-50 focus:border-charcoal-900"
                    >
                      <option value="afternoon-1">Chiều 14:30 – 16:30 (T3–CN)</option>
                      <option value="afternoon-2">Chiều 17:00 – 19:00 (T3–CN)</option>
                      <option value="evening">Tối 19:00 – 21:00 (T3–T6)</option>
                      <option value="weekend-morning">Sáng cuối tuần 09:00 – 11:00 (T7–CN)</option>
                      <option value="online">Lớp Online</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-sm sm:text-base rounded-2xl border-2 border-charcoal-900 shadow-[4px_4px_0px_#18181B] hover:shadow-[5px_5px_0px_#18181B] transition-all uppercase tracking-wider"
                  >
                    XÁC NHẬN GIỮ CHỖ HỌC THỬ CHO BÉ (0Đ)
                  </button>
                  <p className="text-center text-[11px] text-charcoal-500 mt-2">
                    🔒 Học thử miễn phí – Hài lòng mới đăng ký • Bao trọn dụng cụ &amp; vật liệu
                  </p>
                </div>
              </form>
            )}

          </div>
        </div>
      </section>

    </div>
  );
};
