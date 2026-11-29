import React, { useState } from 'react';
import { Eye, Sparkles, Filter, X, ExternalLink, Palette } from 'lucide-react';
import { STUDIO_BRAND } from '../data/studioData';

export const ArtGallery = ({ onOpenTrialModal }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  // 100% ảnh thực tế từ Fanpage Lớp vẽ số không & xưởng vẽ
  const artworks = [
    {
      id: 1,
      title: 'Đêm Rằm Trung Thu & Thỏ Ngọc',
      author: 'Học viên nhí • Lớp Vẽ Số Không',
      category: 'studio_fb',
      medium: 'Sáp dầu & Màu nước',
      milestone: 'Ảnh thực tế tại lớp',
      image: '/assets/fb/fb_student_01.jpg',
      comment: 'Bé tự lên ý tưởng kể chuyện đêm trăng rằm với bánh nướng, đèn lồng và hai chú thỏ ngọc — 100% tự vẽ không vẽ hộ.',
    },
    {
      id: 2,
      title: 'Nàng Bạch Tuyết & Táo Đỏ',
      author: 'Học viên Cấp 2 • Tăng Tốc',
      category: 'studio_fb',
      medium: 'Màu nước & Nhân vật',
      milestone: 'Ảnh thực tế tại lớp',
      image: '/assets/fb/fb_student_04.jpg',
      comment: 'Kỹ thuật dựng hình nhân vật Chibi đáng yêu kết hợp độ loang màu nước trong trẻo và tả khối quả táo nổi bật.',
    },
    {
      id: 3,
      title: 'Khay Sushi Nhật Bản Sắc Màu',
      author: 'Học viên Cấp 2 • Tăng Tốc',
      category: 'studio_fb',
      medium: 'Acrylic trên toan',
      milestone: 'Ảnh thực tế tại lớp',
      image: '/assets/fb/fb_student_05.jpg',
      comment: 'Bố cục góc nhìn từ trên xuống rõ ràng, nét đi chắc tay và phối sắc độ nóng – lạnh vô cùng bắt mắt.',
    },
    {
      id: 4,
      title: 'Chú Nai & Hoa Cẩm Tú Cầu',
      author: 'Học viên Cấp 3 • Bứt Phá',
      category: 'studio_fb',
      medium: 'Acrylic nền tối nâng cao',
      milestone: 'Ảnh thực tế tại lớp',
      image: '/assets/fb/fb_student_06.jpg',
      comment: 'Tả chất lông động vật mềm mại cùng kỹ thuật chấm mảng hoa cẩm tú cầu nổi bật trên nền tối đầy chiều sâu.',
    },
    {
      id: 5,
      title: 'Bình Hoa Cúc Trắng Nền Đêm',
      author: 'Học viên nhí • Lớp Vẽ Số Không',
      category: 'studio_fb',
      medium: 'Acrylic trên toan',
      milestone: 'Ảnh thực tế tại lớp',
      image: '/assets/fb/fb_student_07.jpg',
      comment: 'Luyện kỹ thuật chuyển màu bầu trời đêm và xếp lớp cánh hoa cúc trắng nổi bật trên chiếc bình chấm bi đỏ.',
    },
    {
      id: 6,
      title: 'Sắc Màu Trái Cây Nhiệt Đới',
      author: 'Học viên Cấp 2 • Tăng Tốc',
      category: 'studio_fb',
      medium: 'Acrylic tương phản',
      milestone: 'Ảnh thực tế tại lớp',
      image: '/assets/fb/fb_student_08.jpg',
      comment: 'Khả năng pha màu bậc 2, bậc 3 tươi trong và quan sát chi tiết từng tép bưởi, lát cam, dâu tây cực kỳ tỉ mỉ.',
    },
    {
      id: 7,
      title: 'Chú Bọ Rùa & Hoa Cúc Vàng',
      author: 'Học viên Cấp 1–2 • Lớp Vẽ Số Không',
      category: 'studio_fb',
      medium: 'Acrylic trên toan',
      milestone: 'Ảnh thực tế tại lớp',
      image: '/assets/fb/fb_student_10.jpg',
      comment: 'Tác phẩm rực rỡ sắc vàng – đỏ tương phản sinh động, giúp con rèn sự kiên nhẫn và tự tin trưng bày tại xưởng.',
    },
    {
      id: 8,
      title: 'Đầm Sen Mùa Hạ Khổ Lớn',
      author: 'Học viên nhí • Lớp Vẽ Số Không',
      category: 'studio_fb',
      medium: 'Acrylic trên toan khổ lớn',
      milestone: 'Ảnh thực tế tại lớp',
      image: '/assets/fb/fb_student_11.jpg',
      comment: 'Tư duy không gian xa – gần trên khổ toan lớn cùng câu chuyện thuyền giấy trôi giữa đầm sen đầy trí tưởng tượng.',
    },
    {
      id: 9,
      title: 'Ngọn Hải Đăng Hoàng Hôn',
      author: 'Học viên bắt đầu từ số 0',
      category: 'canvas',
      medium: 'Acrylic trên canvas',
      milestone: 'Tác phẩm trên toan',
      image: '/assets/fb/art_lighthouse.webp',
      comment: 'Làm chủ kỹ thuật hòa sắc hoàng hôn ấm áp và tạo bóng nước phản chiếu sinh động trên toan canvas.',
    },
    {
      id: 10,
      title: 'Bình Hoa Hướng Dương & Cúc Hồng',
      author: 'Lớp Mọi Lứa Tuổi • Số Không',
      category: 'canvas',
      medium: 'Acrylic trên canvas',
      milestone: 'Tác phẩm trên toan',
      image: '/assets/fb/art_flowers.webp',
      comment: 'Tranh tĩnh vật hoa tươi sáng, đắp màu nổi có chiều sâu — hoàn thiện mang về treo trang trí nhà cửa.',
    },
    {
      id: 11,
      title: 'Chú Capybara Thư Giãn',
      author: 'Học viên lớp sáng tạo',
      category: 'canvas',
      medium: 'Acrylic trên canvas',
      milestone: 'Tác phẩm trên toan',
      image: '/assets/fb/art_capybara.webp',
      comment: 'Chủ đề động vật đáng yêu được các bạn nhỏ đặc biệt yêu thích, luyện nét cọ tạo khối lông và gợn sóng nước.',
    },
    {
      id: 12,
      title: 'Ngôi Nhà Nấm Đêm Sao',
      author: 'Học viên Cấp 1 • Khởi Động',
      category: 'canvas',
      medium: 'Acrylic trên canvas',
      milestone: 'Tác phẩm trên toan',
      image: '/assets/fb/art_mushroom.webp',
      comment: 'Rèn luyện nét cong – thẳng cơ bản và phối màu cổ tích rực rỡ cho các bạn nhỏ mới làm quen màu Acrylic.',
    },
  ];

  const filteredArtworks =
    activeFilter === 'all'
      ? artworks
      : artworks.filter((a) => a.category === activeFilter);

  return (
    <section id="tac-pham" className="py-16 lg:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-charcoal-900 text-xs font-bold px-3 py-1 rounded-full border border-amber-300 uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Phòng Trưng Bày Tác Phẩm Thật
          </div>

          <h2 className="text-2xl sm:text-4xl font-heading font-black tracking-tight text-charcoal-900">
            Khoảnh khắc &amp; Tác phẩm từ học viên Lớp Vẽ Số Không
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600">
            100% tác phẩm do chính tay học viên hoàn thiện theo đúng tôn chỉ <strong>"{STUDIO_BRAND.manifesto}"</strong>.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeFilter === 'all'
                  ? 'bg-charcoal-900 text-white shadow-md'
                  : 'bg-amber-50 text-charcoal-700 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              Tất cả ({artworks.length})
            </button>
            <button
              onClick={() => setActiveFilter('studio_fb')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeFilter === 'studio_fb'
                  ? 'bg-brand-400 text-charcoal-900 shadow-md border-2 border-charcoal-900'
                  : 'bg-amber-50 text-charcoal-700 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              📸 Học viên tại lớp (Fanpage)
            </button>
            <button
              onClick={() => setActiveFilter('canvas')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeFilter === 'canvas'
                  ? 'bg-stone-800 text-amber-200 shadow-md'
                  : 'bg-amber-50 text-charcoal-700 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              🖼️ Cận cảnh tranh Canvas
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map((art) => (
            <div
              key={art.id}
              className="group bg-[#FFFDF9] rounded-3xl overflow-hidden border-2 border-amber-200/90 hover:border-charcoal-900 transition-all duration-300 hover:shadow-[4px_4px_0px_0px_#18181B] flex flex-col"
            >
              <div
                className="relative aspect-[4/4] sm:aspect-[5/4] overflow-hidden cursor-pointer bg-stone-100"
                onClick={() => setSelectedArtwork(art)}
              >
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/30 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 bg-white text-charcoal-900 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all">
                    <Eye className="w-3.5 h-3.5" /> Phóng to xem chi tiết
                  </span>
                </div>

                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-amber-300 text-[11px] font-bold text-charcoal-800 shadow-sm">
                  {art.milestone}
                </div>

                <div className="absolute top-3 right-3">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                    art.category === 'studio_fb'
                      ? 'bg-amber-400 text-charcoal-900 border border-amber-500'
                      : 'bg-charcoal-900 text-amber-200 border border-stone-700'
                  }`}>
                    {art.category === 'studio_fb' ? 'Tại lớp' : 'Canvas'}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-black text-lg text-charcoal-900 leading-snug mb-1">
                    {art.title}
                  </h3>
                  
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-amber-800 font-bold mb-3">
                    <span className="font-hand text-base text-stone-800">{art.author}</span>
                    <span className="bg-amber-100 px-2 py-0.5 rounded text-[11px] font-mono text-charcoal-700">
                      {art.medium}
                    </span>
                  </div>

                  <p className="text-xs text-charcoal-600 italic bg-amber-50/70 p-2.5 rounded-xl border border-amber-100/80 leading-relaxed">
                    "{art.comment}"
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-amber-100 flex items-center justify-between">
                  <span className="text-[11px] text-charcoal-500 flex items-center gap-1 font-medium">
                    <Palette className="w-3.5 h-3.5 text-amber-600" />
                    <span>100% học viên tự hoàn thiện</span>
                  </span>

                  <button
                    onClick={onOpenTrialModal}
                    className="text-xs font-bold text-amber-800 hover:text-amber-950 underline decoration-amber-400 decoration-2 underline-offset-4"
                  >
                    Đăng ký học thử →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Link to Facebook Fanpage for more real photos */}
        <div className="mt-10 text-center">
          <a
            href={STUDIO_BRAND.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-amber-50 text-charcoal-900 font-heading font-bold text-xs sm:text-sm rounded-2xl border-2 border-charcoal-900 shadow-[3px_3px_0px_#18181B] hover:-translate-y-0.5 transition-all"
          >
            <span>Xem thêm hàng trăm tác phẩm mới nhất trên Fanpage Lớp vẽ số không</span>
            <ExternalLink className="w-4 h-4 text-amber-700" />
          </a>
        </div>

        {/* Lightbox Modal */}
        {selectedArtwork && (
          <div
            className="fixed inset-0 z-50 bg-charcoal-900/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedArtwork(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden border-2 border-charcoal-900 shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedArtwork(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-charcoal-900 text-white rounded-full flex items-center justify-center hover:bg-stone-800 transition-colors"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative max-h-[60vh] bg-stone-900 flex items-center justify-center overflow-hidden">
                <img
                  src={selectedArtwork.image}
                  alt={selectedArtwork.title}
                  className="max-h-[60vh] w-auto object-contain"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-heading font-black text-charcoal-900">
                    {selectedArtwork.title}
                  </h3>
                  <span className="text-xs font-bold bg-amber-100 text-charcoal-800 px-3 py-1 rounded-full border border-amber-300">
                    {selectedArtwork.milestone}
                  </span>
                </div>

                <p className="text-sm font-semibold text-amber-700 mb-2 font-hand text-lg">
                  {selectedArtwork.author} • Chất liệu: {selectedArtwork.medium}
                </p>

                <p className="text-sm text-charcoal-700 leading-relaxed bg-amber-50 p-3 rounded-xl border border-amber-200 mb-4">
                  <strong>Điểm nổi bật:</strong> {selectedArtwork.comment}
                </p>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setSelectedArtwork(null)}
                    className="px-4 py-2 text-xs font-bold text-charcoal-700 hover:bg-stone-100 rounded-xl"
                  >
                    Đóng
                  </button>
                  <button
                    onClick={() => {
                      setSelectedArtwork(null);
                      onOpenTrialModal();
                    }}
                    className="px-5 py-2 bg-brand-400 text-charcoal-900 font-bold text-xs rounded-xl border-2 border-charcoal-900 shadow-[2px_2px_0px_#18181B]"
                  >
                    Đăng ký học thử miễn phí (0đ)
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
