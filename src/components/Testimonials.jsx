import React, { useState } from 'react';
import { Star, Quote, Heart, CheckCircle, Sparkles } from 'lucide-react';
import { STUDIO_BRAND } from '../data/studioData';

export const Testimonials = () => {
  const [filter, setFilter] = useState('all');

  const reviews = [
    {
      id: 1,
      type: 'parent',
      name: 'Chị Lan Hương',
      initials: 'LH',
      badgeTone: 'bg-amber-100 text-amber-900 border-amber-300',
      role: 'Phụ huynh bé Minh An (7 tuổi)',
      branch: 'CS1 Thanh Xuân — 96B Nguyễn Huy Tưởng',
      course: 'Cấp 2: Tăng Tốc (7–11 tuổi)',
      rating: 5,
      content: 'Trước đây con rất mê điện thoại, ngồi học gì cũng nhanh chán. Từ ngày sang Số Không ở Nguyễn Huy Tưởng, cuối tuần nào con cũng hào hứng đòi đi vẽ. Thích nhất là các cô không hề vẽ hộ hay dựng hình hộ, nên tranh con mang về rất tự nhiên và đúng cá tính của bé.',
      highlight: 'Con rời xa điện thoại, tự tin tự vẽ 100% không cần cô cầm tay'
    },
    {
      id: 2,
      type: 'parent',
      name: 'Anh Trần Quốc Huy',
      initials: 'QH',
      badgeTone: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      role: 'Phụ huynh bé Bảo Nam (6 tuổi)',
      branch: 'CS2 Yên Hòa — Cầu Giấy, Hà Nội',
      course: 'Cấp 1: Khởi Động (4–6 tuổi)',
      rating: 5,
      content: 'Buổi đầu đến được học thử miễn phí và kiểm tra năng khiếu rất kỹ, sau đó cô thiết kế lộ trình riêng chứ không dạy đại trà. Học phí đã bao gồm toàn bộ màu vẽ và dụng cụ nên bố mẹ rất nhàn, cuối khóa còn có triển lãm tranh để con tự thuyết trình trước cả lớp.',
      highlight: 'Kiểm tra năng khiếu kỹ, bao trọn họa cụ và có triển lãm cuối khóa'
    },
    {
      id: 3,
      type: 'parent',
      name: 'Chị Thu Trang',
      initials: 'TT',
      badgeTone: 'bg-orange-100 text-orange-900 border-orange-300',
      role: 'Phụ huynh bé Gia Hân (10 tuổi)',
      branch: 'CS4 Lê Chân — 169A Trại Lẻ, Hải Phòng',
      course: 'Acrylic & Màu nước sáng tạo',
      rating: 5,
      content: 'Mình rất ưng lịch học ở Số Không vì có đủ ca chiều 14h30, 17h00 đến tối 19h00 từ thứ 3 tới chủ nhật, con đi học thêm ở trường về vẫn dễ sắp xếp. Bé học được thử từ sáp dầu, màu nước đến vẽ Acrylic trên toan nên lúc nào cũng háo hức.',
      highlight: 'Lịch học linh hoạt, đa dạng chất liệu giúp con luôn hào hứng'
    },
    {
      id: 4,
      type: 'adult',
      name: 'Anh Hoàng Nam',
      initials: 'HN',
      badgeTone: 'bg-stone-200 text-charcoal-900 border-stone-300',
      role: 'Học viên lớp 16+ (Mỹ Đình / Ngô Quyền)',
      branch: 'CS5 Ngô Quyền — 43 Phạm Minh Đức, HP',
      course: 'Mỹ Thuật Người Lớn — Acrylic & Ký họa',
      rating: 5,
      content: 'Ban đầu nghĩ mình không có năng khiếu thì khó theo học, nhưng thầy cô tại Số Không hướng dẫn từng bước từ phác thảo đến pha màu cực kỳ dễ hiểu. Ca tối 19h–21h sau giờ làm đến xưởng vẽ vừa thư giãn đầu óc vừa có tranh đẹp mang về treo.',
      highlight: 'Bắt đầu từ số 0 vẫn vẽ được tranh hoàn chỉnh nhờ phương pháp đúng'
    }
  ];

  const filteredReviews = filter === 'all' ? reviews : reviews.filter(r => r.type === filter);

  return (
    <section id="cam-nhan" className="py-16 lg:py-20 bg-[#FFFDF7] border-t border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-charcoal-900 text-xs font-bold px-3 py-1 rounded-full border border-amber-300 uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            Cộng Đồng {STUDIO_BRAND.fbFollowers} Phụ Huynh &amp; Học Viên
          </div>

          <h2 className="text-2xl sm:text-4xl font-heading font-black tracking-tight text-charcoal-900">
            Phụ huynh &amp; Học viên chia sẻ về Số Không
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600">
            Sự tiến bộ mỗi ngày và niềm vui khi cầm cọ của học viên chính là thước đo giá trị nhất tại 5 cơ sở Hà Nội &amp; Hải Phòng.
          </p>

          {/* Filter Pills */}
          <div className="flex justify-center gap-2 mt-6">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filter === 'all'
                  ? 'bg-charcoal-900 text-white shadow-sm'
                  : 'bg-white text-charcoal-700 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              Tất cả chia sẻ
            </button>
            <button
              onClick={() => setFilter('parent')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filter === 'parent'
                  ? 'bg-amber-400 text-charcoal-900 shadow-sm border border-charcoal-900'
                  : 'bg-white text-charcoal-700 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              Phụ huynh lớp Trẻ em
            </button>
            <button
              onClick={() => setFilter('adult')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filter === 'adult'
                  ? 'bg-stone-800 text-amber-200 shadow-sm'
                  : 'bg-white text-charcoal-700 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              Học viên Người lớn
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-amber-200/90 hover:border-charcoal-900 transition-all duration-300 hover:shadow-[4px_4px_0px_0px_#18181B] flex flex-col justify-between relative"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-stone-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/80">
                    {rev.branch}
                  </span>
                </div>

                <h4 className="font-heading font-bold text-base text-charcoal-900 mb-3 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>"{rev.highlight}"</span>
                </h4>

                <p className="text-sm text-charcoal-700 leading-relaxed mb-6">
                  {rev.content}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-amber-100">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-heading font-black text-xs tracking-wide flex-shrink-0 ${rev.badgeTone}`}
                    aria-hidden="true"
                  >
                    {rev.initials}
                  </div>
                  <div>
                    <h5 className="font-heading font-black text-sm text-charcoal-900 flex items-center gap-1.5">
                      {rev.name}
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    </h5>
                    <p className="text-xs text-charcoal-500">
                      {rev.role} • <span className="text-amber-700 font-medium">{rev.course}</span>
                    </p>
                  </div>
                </div>
                <Quote className="w-7 h-7 text-amber-200/80 flex-shrink-0 hidden sm:block" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
