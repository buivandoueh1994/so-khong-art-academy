import React, { useState } from 'react';
import { BrushDoodle } from '../components/Doodles';
import {
  CheckCircle2, Clock, Calendar, Laptop,
  ArrowRight, Palette, Frame, Star, Phone
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sendLeadToTelegram } from '../services/telegramService';
import { sendLeadToGoogleSheet, formatBranchName } from '../services/googleSheetService';
import { STUDIO_BRAND, STUDIO_BRANCHES, DEFAULT_BRANCH_ID } from '../data/studioData';

export const AdultsPage = ({ onOpenTrialModal, onNavigateHome }) => {
  const [selectedMedium, setSelectedMedium] = useState('acrylic');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    medium: 'acrylic',
    branch: DEFAULT_BRANCH_ID,
    preferredTime: 'evening',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const mediums = [
    {
      id: 'acrylic',
      name: 'Acrylic Trên Toan Canvas',
      tag: 'Phù Hợp Nhất Cho Người Mới Từ Số 0',
      description: 'Chất liệu hiện đại dễ làm chủ nhất: màu sắc rực rỡ, nhanh khô, độ che phủ tốt và hoàn thiện tranh treo trang trí nhà ngay sau khóa.',
      highlights: [
        'Học pha màu cơ bản đến hòa sắc nâng cao, chuyển sắc sáng – tối',
        'Làm chủ các loại cọ bản, cọ nét và kỹ thuật chồng lớp tạo chiều sâu',
        'Sáng tác tranh phong cảnh, hoa cỏ, tĩnh vật hoặc động vật yêu thích',
        'Học phí đã bao gồm toàn bộ toan canvas, màu vẽ và dụng cụ tại lớp',
      ],
      idealFor: 'Người mới bắt đầu chưa từng cầm cọ muốn hoàn thiện tranh đẹp treo tường.',
    },
    {
      id: 'watercolor',
      name: 'Màu Nước Trong Trẻo (Watercolor)',
      tag: 'Nhẹ Nhàng & Thư Giãn',
      description: 'Nghệ thuật tinh tế của nước và sắc màu. Mang lại cảm giác tĩnh tại, nhẹ nhàng sau giờ làm việc và học tập căng thẳng.',
      highlights: [
        'Làm chủ kỹ thuật loang màu (Wet-on-wet), chồng lớp & kiểm soát lượng nước',
        'Luyện cọ chi tiết theo chủ đề hoa lá, đồ ăn, phong cảnh & bưu thiếp',
        'Giấy vẽ mỹ thuật và bộ màu nước chất lượng cao được chuẩn bị sẵn',
        'Giáo viên kèm sát từng bước theo tốc độ riêng của học viên',
      ],
      idealFor: 'Những ai yêu thích sự nhẹ nhàng, tinh tế và muốn thư giãn cuối ngày.',
    },
    {
      id: 'sketching',
      name: 'Vẽ Chì, Phác Thảo & Thời Trang',
      tag: 'Nền Tảng Vững Chắc & Sáng Tạo',
      description: 'Rèn luyện tư duy hình khối, ánh sáng sáng – tối bằng bút chì hoặc phác thảo nhân vật, dáng người và thiết kế thời trang.',
      highlights: [
        'Luyện nét chì, đánh bóng sắc độ, dựng hình tĩnh vật & tỷ lệ khuôn mặt',
        'Cấu trúc dáng người, phác thảo nhân vật & thiết kế trang phục sáng tạo',
        'Luật viễn cận phối cảnh không gian và ký họa đời sống',
        'Xây dựng nền tảng mỹ thuật bài bản từ con số 0',
      ],
      idealFor: 'Sinh viên, người yêu thời trang, truyện tranh hoặc muốn xây nền tảng hình họa chuẩn.',
    },
    {
      id: 'digital',
      name: 'Digital Painting & Lớp Online',
      tag: 'Hiện Đại & Linh Hoạt Mọi Nơi',
      description: 'Ứng dụng tư duy hội họa lên bảng vẽ điện tử / iPad hoặc theo học trực tuyến 1:1 cùng giáo viên Số Không ở bất kỳ tỉnh thành nào.',
      highlights: [
        'Áp dụng quy trình phác thảo, lên mảng màu, ánh sáng trên phần mềm vẽ số',
        'Sáng tạo minh họa nhân vật, phong cảnh và truyện tranh kỹ thuật số',
        'Lớp Online tương tác trực tiếp cùng giáo viên cho học viên ở xa HN & HP',
        'Nhận xét chỉnh sửa bài chi tiết sau mỗi buổi học',
      ],
      idealFor: 'Bạn trẻ yêu thích vẽ kỹ thuật số, minh họa hoặc học viên ngoài Hà Nội & Hải Phòng.',
    },
  ];

  const currentMedium = mediums.find((m) => m.id === selectedMedium);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Vui lòng nhập họ và tên';
    if (!formData.phone.trim()) newErrors.phone = 'Vui lòng nhập số điện thoại / Zalo';
    else if (!/^(0|84)(3|5|7|8|9)[0-9]{8}$/.test(formData.phone.replace(/[\s.-]/g, ''))) {
      newErrors.phone = 'Số điện thoại không hợp lệ (VD: 0345 717 689)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const mediumObj = mediums.find((m) => m.id === formData.medium);
    const timeScheduleMap = {
      evening: 'Ca tối trong tuần (19:00 – 21:00, T3–T6)',
      'afternoon-1': 'Ca chiều 1 (14:30 – 16:30, T3–CN)',
      'afternoon-2': 'Ca chiều 2 (17:00 – 19:00, T3–CN)',
      'weekend-morning': 'Sáng cuối tuần (09:00 – 11:00, T7–CN)',
      online: 'Lớp Online linh hoạt',
    };

    const leadPayload = {
      name: formData.fullName,
      phone: formData.phone,
      course: formData.medium,
      need: `Mỹ Thuật Người Lớn & Online - ${mediumObj ? mediumObj.name : formData.medium}`,
      branch: formData.branch,
      preferredTime: timeScheduleMap[formData.preferredTime] || formData.preferredTime,
      source: 'Trang Mỹ Thuật Người Lớn & Online (Dedicated Page)',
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
      <div className="bg-stone-100/80 border-b border-stone-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-charcoal-600">
          <button
            onClick={onNavigateHome}
            className="hover:text-charcoal-900 hover:underline font-medium"
          >
            Trang chủ
          </button>
          <span>/</span>
          <span className="font-bold text-charcoal-900 bg-stone-200/80 px-2 py-0.5 rounded">
            Mỹ Thuật Người Lớn (16+) &amp; Lớp Online
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-stone-100/60 via-amber-50/20 to-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-stone-900 text-amber-300 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider mb-4 shadow-sm">
                <BrushDoodle className="w-4 h-4" />
                Trung Tâm Mỹ Thuật Cho Mọi Lứa Tuổi • Trực Tiếp &amp; Online
              </div>

              <h1 className="text-3xl sm:text-5xl font-heading font-black text-charcoal-900 tracking-tight leading-tight mb-4">
                Vẽ Đẹp Không Cần Năng Khiếu – <br />
                <span className="text-amber-700 underline decoration-amber-400 decoration-wavy">
                  Bắt Đầu Từ Con Số 0
                </span>
              </h1>

              <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-6">
                Tại <strong>Mỹ Thuật Số Không</strong>, ai cũng có thể vẽ nên những bức tranh có hồn chỉ cần đúng phương pháp. Giáo viên chuyên ngành Mỹ thuật hướng dẫn từng bước, lịch học ca tối &amp; cuối tuần linh hoạt tại <strong>05 cơ sở Hà Nội – Hải Phòng</strong> hoặc <strong>Lớp Online</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-charcoal-800 bg-white p-2.5 rounded-xl border border-stone-200 shadow-sm">
                  <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Ca tối 19:00–21:00 &amp; Chiều/Cuối tuần</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-charcoal-800 bg-white p-2.5 rounded-xl border border-stone-200 shadow-sm">
                  <Palette className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Đã bao gồm toàn bộ dụng cụ &amp; màu vẽ</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-charcoal-800 bg-white p-2.5 rounded-xl border border-stone-200 shadow-sm">
                  <Laptop className="w-4 h-4 text-amber-700 flex-shrink-0" />
                  <span>Có Lớp Online tương tác trực tiếp</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-charcoal-800 bg-white p-2.5 rounded-xl border border-stone-200 shadow-sm">
                  <Frame className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Lộ trình riêng – 100% tự tay hoàn thiện</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    const el = document.getElementById('form-dang-ky-nguoi-lon');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-4 bg-charcoal-900 hover:bg-charcoal-800 text-amber-300 font-heading font-black text-sm sm:text-base rounded-2xl border-2 border-charcoal-900 shadow-[4px_4px_0px_#FACC15] hover:shadow-[5px_5px_0px_#FACC15] hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  <span>Đăng ký học thử miễn phí (0đ)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${STUDIO_BRAND.hotlineTel}`}
                  className="px-5 py-4 bg-white hover:bg-stone-100 text-charcoal-800 font-bold text-sm rounded-2xl border-2 border-stone-300 flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>Hotline: {STUDIO_BRAND.hotlineDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border-2 border-charcoal-900 shadow-[6px_6px_0px_#18181B] bg-stone-100">
                <img
                  src="/assets/hero_adults.jpg"
                  alt="Không gian Mỹ Thuật Số Không cho người lớn"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-stone-900/90 backdrop-blur-sm p-3.5 rounded-2xl border border-stone-700 shadow-md flex items-center justify-between text-white">
                  <div>
                    <p className="text-xs font-black text-amber-300">Mỹ Thuật Số Không (16+)</p>
                    <p className="text-[11px] text-stone-300">Học thử miễn phí • Ưu đãi đến {STUDIO_BRAND.promoDiscount}</p>
                  </div>
                  <span className="bg-amber-400 text-charcoal-900 text-[10px] font-bold px-2 py-1 rounded-md">
                    Bao trọn họa cụ
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Nhóm Chất Liệu & Bộ Môn */}
      <section className="py-16 bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-charcoal-800 bg-stone-100 px-3 py-1 rounded-full border border-stone-300">
              Đa Dạng Chất Liệu &amp; Hình Thức Học
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-charcoal-900 mt-2">
              Lựa chọn chất liệu bạn yêu thích
            </h2>
            <p className="text-sm text-charcoal-600 mt-2">
              Bắt đầu từ bất kỳ chất liệu nào hoặc kết hợp nhiều thể loại theo lộ trình cá nhân hóa 1:1.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {mediums.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMedium(m.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-2xl font-heading font-bold text-xs sm:text-sm transition-all border-2 ${
                    selectedMedium === m.id
                      ? 'bg-charcoal-900 text-amber-300 border-charcoal-900 shadow-[3px_3px_0px_#FACC15] -translate-y-0.5'
                      : 'bg-stone-50 text-charcoal-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {m.name.split(' (')[0]}
                </button>
              ))}
            </div>
          </div>

          {currentMedium && (
            <div className="bg-[#FFFDF9] rounded-3xl border-2 border-charcoal-900 shadow-[6px_6px_0px_#18181B] p-6 sm:p-10 max-w-4xl mx-auto animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-200">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-400 text-charcoal-900">
                      {currentMedium.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-heading font-black text-charcoal-900">
                      {currentMedium.name}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal-600 mt-1.5">
                    {currentMedium.description}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-heading font-bold text-sm text-charcoal-900 uppercase tracking-wider mb-3">
                  Nội dung trọng tâm trong khóa:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentMedium.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-stone-200 text-xs text-charcoal-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-amber-100/70 p-4 rounded-2xl border border-amber-300 text-xs sm:text-sm text-amber-950 mb-6">
                <strong>💡 Phù hợp nhất cho: </strong>
                <span>{currentMedium.idealFor}</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-200">
                <div className="text-xs text-charcoal-600 flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>{STUDIO_BRAND.promise} • Bao trọn dụng cụ &amp; vật liệu học tập</span>
                </div>

                <button
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, medium: currentMedium.id }));
                    const el = document.getElementById('form-dang-ky-nguoi-lon');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-charcoal-900 text-amber-300 font-heading font-black text-xs sm:text-sm rounded-xl border border-charcoal-900 hover:bg-charcoal-800 shadow-[3px_3px_0px_#FACC15]"
                >
                  Đăng ký thử chất liệu này
                </button>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* Lịch Học Buổi Tối & Cuối Tuần */}
      <section className="py-16 bg-[#FFFDF7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-heading font-black text-charcoal-900">
              Lịch học linh hoạt cho người bận rộn
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Chủ động chọn ca chiều, ca tối hoặc cuối tuần từ Thứ 3 đến Chủ Nhật — hỗ trợ xếp học bù khi bận công tác.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-6 border-2 border-stone-200 shadow-sm">
              <h3 className="font-heading font-black text-base text-charcoal-900 mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                Ca Tối Trong Tuần (Thứ 3 – Thứ 6)
              </h3>
              <ul className="space-y-2.5 text-xs text-charcoal-700">
                <li className="flex justify-between p-2.5 bg-stone-50 rounded-xl">
                  <strong>Ca tối:</strong> <span>19:00 – 21:00 (Phù hợp người đi làm &amp; SV)</span>
                </li>
                <li className="p-3 bg-amber-50 rounded-xl text-amber-900 text-[11px] leading-relaxed">
                  🎨 <em>Hoặc đăng ký học Online tương tác trực tiếp ngay tại nhà nếu bạn ở ngoài Hà Nội &amp; Hải Phòng.</em>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-6 border-2 border-stone-200 shadow-sm">
              <h3 className="font-heading font-black text-base text-charcoal-900 mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-600" />
                Ca Chiều (T3–CN) &amp; Sáng Cuối Tuần
              </h3>
              <ul className="space-y-2.5 text-xs text-charcoal-700">
                <li className="flex justify-between p-2.5 bg-stone-50 rounded-xl">
                  <strong>Ca sáng (T7 &amp; CN):</strong> <span>09:00 – 11:00</span>
                </li>
                <li className="flex justify-between p-2.5 bg-stone-50 rounded-xl">
                  <strong>Ca chiều 1 (T3 – CN):</strong> <span>14:30 – 16:30</span>
                </li>
                <li className="flex justify-between p-2.5 bg-stone-50 rounded-xl">
                  <strong>Ca chiều 2 (T3 – CN):</strong> <span>17:00 – 19:00</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Form Đăng Ký Trải Nghiệm Riêng Người Lớn */}
      <section id="form-dang-ky-nguoi-lon" className="py-16 bg-gradient-to-b from-white to-stone-100 border-t border-stone-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border-2 border-charcoal-900 shadow-[8px_8px_0px_#18181B] p-6 sm:p-10">
            
            <div className="text-center mb-8">
              <span className="inline-block bg-charcoal-900 text-amber-300 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                Học Thử Miễn Phí (0đ) • Ưu Đãi Đến {STUDIO_BRAND.promoDiscount}
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-charcoal-900">
                Đăng ký trải nghiệm vẽ tranh Người lớn &amp; Online
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                {STUDIO_BRAND.promise} Nhận đánh giá &amp; tư vấn lộ trình cá nhân hóa 1:1.
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 border-2 border-emerald-500">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="font-heading font-black text-2xl text-charcoal-900 mb-2">
                  Đã Nhận Đăng Ký Của Bạn!
                </h4>
                <p className="text-xs sm:text-sm text-charcoal-700 max-w-md mx-auto mb-6">
                  Cảm ơn <strong>{formData.fullName}</strong>! Tư vấn viên tại <strong>{formatBranchName(formData.branch)}</strong> sẽ liên hệ lại sớm nhất qua điện thoại/Zalo <strong>{formData.phone}</strong> để sắp xếp lịch học thử cho bạn.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 bg-charcoal-900 text-amber-300 font-bold text-xs rounded-xl"
                >
                  Đăng ký thêm cho bạn đi cùng
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1">
                    Họ và tên của bạn *
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="VD: Nguyễn Thảo My"
                    className={`w-full px-4 py-3 rounded-xl border-2 text-xs sm:text-sm outline-none ${
                      errors.fullName ? 'border-red-500 bg-red-50' : 'border-stone-300 focus:border-charcoal-900'
                    }`}
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1">
                    Số điện thoại / Zalo nhận lịch *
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
                    Chất liệu / Hình thức bạn muốn thử:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {mediums.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, medium: m.id })}
                        className={`p-2.5 rounded-xl border-2 text-xs font-bold transition-all text-left ${
                          formData.medium === m.id
                            ? 'border-charcoal-900 bg-stone-900 text-amber-300 shadow-[2px_2px_0px_#FACC15]'
                            : 'border-stone-200 bg-stone-50 text-charcoal-700'
                        }`}
                      >
                        {m.name.split(' (')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-charcoal-800 mb-1">
                      Cơ sở thuận tiện:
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
                      Khung giờ bạn rảnh nhất:
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full p-2.5 rounded-xl border-2 border-stone-200 text-xs outline-none bg-stone-50 focus:border-charcoal-900"
                    >
                      <option value="evening">Ca tối 19:00 – 21:00 (T3–T6)</option>
                      <option value="afternoon-1">Ca chiều 14:30 – 16:30 (T3–CN)</option>
                      <option value="afternoon-2">Ca chiều 17:00 – 19:00 (T3–CN)</option>
                      <option value="weekend-morning">Sáng cuối tuần 09:00 – 11:00 (T7–CN)</option>
                      <option value="online">Lớp Online linh hoạt</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-4 bg-charcoal-900 hover:bg-charcoal-800 text-amber-300 font-heading font-black text-sm sm:text-base rounded-2xl border-2 border-charcoal-900 shadow-[4px_4px_0px_#FACC15] hover:shadow-[5px_5px_0px_#FACC15] transition-all uppercase tracking-wider"
                  >
                    XÁC NHẬN GIỮ CHỖ TRẢI NGHIỆM (0Đ)
                  </button>
                  <p className="text-center text-[11px] text-charcoal-500 mt-2">
                    🔒 Học thử miễn phí – Hài lòng mới đăng ký • Không phát sinh phụ phí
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
