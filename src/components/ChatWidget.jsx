import React, { useState, useRef, useEffect } from 'react';
import {
  MessageCircle, X, Send, Sparkles, RefreshCw,
  ChevronUp, ShieldCheck, ArrowRight
} from 'lucide-react';
import { generateBotResponse, saveLead, getShortBranchName, detectBranch } from '../services/chatbotService';
import { formatBranchName } from '../services/googleSheetService';
import { BrandStamp } from './Doodles';
import { STUDIO_BRAND, STUDIO_BRANCHES, DEFAULT_BRANCH_ID } from '../data/studioData';
import confetti from 'canvas-confetti';

const INITIAL_MESSAGES = [
  {
    id: 'msg-init-1',
    sender: 'bot',
    text: 'Dạ trung tâm **Lớp Vẽ Số Không** xin chào ba mẹ và anh/chị ạ! 🎨\n\nTrung tâm có **05 cơ sở trực tiếp tại Hà Nội & Hải Phòng** (lớp giới hạn **tối đa 10 bạn** kèm **02 giáo viên chính + 01 trợ giảng**), hiện đang **tặng buổi học thử 02 tiếng miễn phí** + đánh giá lộ trình riêng và ưu đãi học phí hấp dẫn.\n\nMình đang tìm hiểu lớp vẽ cho **bé mấy tuổi** (hay lớp **Người lớn 16+**) và ở khu vực nào để em tư vấn sát nhất ạ?'
  }
];

export const ChatWidget = ({ onOpenTrialModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isSpeedDialOpen, setIsSpeedDialOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const [leadFormData, setLeadFormData] = useState({
    name: '',
    phone: '',
    audience: 'kids',
    branch: DEFAULT_BRANCH_ID,
  });
  const [leadFormSubmitted, setLeadFormSubmitted] = useState(false);
  const [isLeadDrawerOpen, setIsLeadDrawerOpen] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTeaser(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowScrollTop(window.scrollY > 350);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('sokhong_chat_history_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch (e) {}
  }, []);

  useEffect(() => {
    try {
      if (messages.length > 0) {
        localStorage.setItem('sokhong_chat_history_v3', JSON.stringify(messages));
      }
    } catch (e) {}
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleOpen = () => {
    setIsOpen(true);
    setShowTeaser(false);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 200);
  };

  const handleReset = () => {
    if (window.confirm('Bắt đầu cuộc trò chuyện mới?')) {
      setMessages(INITIAL_MESSAGES);
      localStorage.removeItem('sokhong_chat_history_v3');
      setLeadFormSubmitted(false);
      setIsLeadDrawerOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendMessage = async (textToSend) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isTyping) return;

    const detectedBranchInMsg = detectBranch(text);
    if (detectedBranchInMsg) {
      setLeadFormData((prev) => ({ ...prev, branch: detectedBranchInMsg }));
    }

    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
    };

    const currentHistory = [...messages, userMsg];
    setMessages(currentHistory);
    setInputValue('');
    setIsTyping(true);

    try {
      const botReply = await generateBotResponse(text, currentHistory);
      setIsTyping(false);

      const botMsg = {
        id: `msg-bot-${Date.now()}`,
        sender: 'bot',
        text: botReply.text,
        showLeadCard: botReply.showLeadCard && !leadFormSubmitted,
        branchOptions: botReply.branchOptions || null,
        quickReplies: botReply.quickReplies || null,
      };

      setMessages((prev) => [...prev, botMsg]);

      if (botReply.leadCaptured) {
        try {
          confetti({ particleCount: 70, spread: 50, origin: { y: 0.6 } });
        } catch (e) {}
      }
    } catch (err) {
      console.error('Error generating bot response:', err);
      setIsTyping(false);
    }
  };

  const handleMiniLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadFormData.phone.trim()) {
      alert('Vui lòng nhập số điện thoại hoặc Zalo để em giữ chỗ nhé!');
      return;
    }

    saveLead({
      name: leadFormData.name || '',
      phone: leadFormData.phone,
      course: leadFormData.audience,
      need: leadFormData.audience === 'kids' ? 'Lớp Vẽ Trẻ Em (4–15 tuổi)' : 'Lớp Vẽ Người Lớn (16+)',
      branch: leadFormData.branch,
      source: 'Chatbot - Mini Lead Card',
    });

    setLeadFormSubmitted(true);
    setIsLeadDrawerOpen(false);

    try {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    } catch (e) {}

    const confirmMsg = {
      id: `msg-bot-confirm-${Date.now()}`,
      sender: 'bot',
      text: `Dạ em cảm ơn ${leadFormData.name ? 'ba mẹ **' + leadFormData.name + '**' : 'ba mẹ'} rất nhiều ạ! 🎉\n\nEm đã lưu lịch giữ **01 suất học thử miễn phí trọn vẹn 02 tiếng** tại **${formatBranchName(leadFormData.branch)}** (trung tâm đã chuẩn bị sẵn 100% họa phẩm, bé không cần mang đồ ạ).\n\n📞 **Tư vấn viên tại ${getShortBranchName(leadFormData.branch)} sẽ kết bạn Zalo / liên hệ sớm nhất** qua số **${leadFormData.phone}** để chốt khung giờ học thử phù hợp nhất ạ! 🎨`,
    };

    setMessages((prev) => [...prev, confirmMsg]);
  };

  const quickPrompts = [
    '💰 Học phí & Ưu đãi mới nhất',
    '⚡ Đặt buổi học thử 0đ (2h)',
    '👩‍🎨 Sĩ số & Trình độ giáo viên',
    '🎨 Dạy sáng tạo hay chép tranh?',
    '🖌️ Lớp Người lớn (mẹ học cùng bé)',
  ];

  const renderFormattedText = (raw) => {
    const lines = raw.split('\n');
    return lines.map((line, lIdx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <React.Fragment key={lIdx}>
          {parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={pIdx} className="font-extrabold text-charcoal-900">{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
          {lIdx < lines.length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  return (
    <>
      <aside aria-label="Hỗ trợ & Đăng ký nhanh" className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-2 pointer-events-auto">
        
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-full bg-white/95 text-charcoal-700 hover:text-charcoal-900 shadow-md border border-stone-200 flex items-center justify-center transition-all hover:-translate-y-0.5 animate-fadeIn"
            aria-label="Cuộn lên đầu trang"
            title="Lên đầu trang"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        )}

        {!isOpen && showTeaser && (
          <div className="hidden sm:block bg-white rounded-2xl p-2.5 pr-7 border-2 border-zinc-900 shadow-[3px_3px_0px_#18181B] max-w-[240px] text-xs relative mb-1 animate-fadeIn">
            <button
              onClick={() => setShowTeaser(false)}
              className="absolute top-1.5 right-1.5 text-stone-400 hover:text-charcoal-900 p-0.5"
              aria-label="Đóng thông báo"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-start gap-1.5">
              <span className="text-sm">🎨</span>
              <p className="text-charcoal-800 font-medium text-[11px] leading-tight">
                Ưu đãi học phí <strong>đến 25%</strong> + <strong>Học thử miễn phí</strong>! Nhắn Lớp Vẽ Số Không nhé!
              </p>
            </div>
          </div>
        )}

        {!isOpen && isSpeedDialOpen && (
          <div className="flex flex-col items-end gap-2 mb-1 animate-fadeIn">
            <button
              onClick={() => {
                setIsSpeedDialOpen(false);
                onOpenTrialModal();
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-brand-400 hover:bg-brand-300 text-charcoal-900 font-heading font-black text-xs rounded-full border-2 border-zinc-900 shadow-[2px_2px_0px_#18181B] hover:shadow-[3px_3px_0px_#18181B] hover:-translate-y-0.5 transition-all"
              title="Đăng ký suất học thử 0đ"
            >
              <Sparkles className="w-3.5 h-3.5 text-charcoal-900 flex-shrink-0" />
              <span>Học thử 0đ</span>
            </button>

            <a
              href={STUDIO_BRAND.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#1877F2] hover:bg-[#1465cc] text-white px-3.5 py-1.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all border border-blue-400 text-xs font-bold"
              title="Nhắn Messenger Fanpage Lớp vẽ số không"
            >
              <MessageCircle className="w-4 h-4 flex-shrink-0" />
              <span>Messenger FB</span>
            </a>

            <a
              href={STUDIO_BRAND.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#0068FF] hover:bg-[#0054cc] text-white px-3.5 py-1.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all border border-blue-400 text-xs font-bold"
              title="Nhắn tin Zalo 0345 717 689"
            >
              <svg className="w-4 h-4 fill-white flex-shrink-0" viewBox="0 0 48 48">
                <path d="M24 4C12.95 4 4 12.51 4 23.01c0 5.92 2.83 11.23 7.29 14.77l-1.87 6.94c-.21.78.53 1.46 1.25 1.15l7.73-3.32c1.78.47 3.66.73 5.6.73 11.05 0 20-8.51 20-19.01S35.05 4 24 4zm4.8 24.3h-9.6c-.66 0-1.2-.54-1.2-1.2 0-.66.54-1.2 1.2-1.2h6.9L18 16.5c-.32-.4-.24-.98.17-1.29.4-.31.98-.24 1.29.17l8.74 10.92c.3.38.2.93-.16 1.2-.33.25-.79.3-.94.3zm6.4-1.2c0 .66-.54 1.2-1.2 1.2h-3.2c-.66 0-1.2-.54-1.2-1.2V15.2c0-.66.54-1.2 1.2-1.2h3.2c.66 0 1.2.54 1.2 1.2v11.9z" />
              </svg>
              <span>Chat Zalo</span>
            </a>
          </div>
        )}

        <div className="flex items-center gap-2">
          {!isOpen && (
            <button
              onClick={() => setIsSpeedDialOpen(!isSpeedDialOpen)}
              className={`w-9 h-9 rounded-full border-2 border-zinc-900 flex items-center justify-center transition-all ${
                isSpeedDialOpen
                  ? 'bg-charcoal-900 text-white rotate-45 shadow-[2px_2px_0px_#18181B]'
                  : 'bg-white hover:bg-stone-100 text-charcoal-800 shadow-[2px_2px_0px_#18181B] hover:-translate-y-0.5'
              }`}
              title={isSpeedDialOpen ? 'Đóng tiện ích' : 'Kênh hỗ trợ nhanh (Zalo, Messenger, Học thử 0đ)'}
              aria-label="Kênh hỗ trợ khác"
            >
              <span className="text-base font-black leading-none">{isSpeedDialOpen ? '×' : '+'}</span>
            </button>
          )}

          <button
            onClick={() => (isOpen ? setIsOpen(false) : handleOpen())}
            className={`group relative flex items-center gap-2 p-3 sm:px-4 sm:py-3 rounded-full border-2 border-zinc-900 shadow-[3px_3px_0px_#18181B] hover:shadow-[4px_4px_0px_#18181B] hover:-translate-y-0.5 active:translate-y-0.5 transition-all ${
              isOpen ? 'bg-charcoal-900 text-amber-300' : 'bg-brand-400 hover:bg-brand-300 text-charcoal-900'
            }`}
            aria-label={isOpen ? 'Đóng cửa sổ chat' : 'Mở chatbot tư vấn'}
            title="Tư vấn Lớp Vẽ Số Không"
          >
            {!isOpen && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 pointer-events-none">
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white shadow-[0_0_8px_#10B981]"></span>
              </span>
            )}

            {isOpen ? (
              <X className="w-6 h-6 text-amber-300" />
            ) : (
              <>
                <BrandStamp className="w-6 h-6 flex-shrink-0" />
                <span className="font-heading font-black text-xs tracking-tight pr-1 hidden sm:inline">
                  Tư Vấn AI
                </span>
              </>
            )}
          </button>
        </div>

      </aside>

      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[92vw] sm:w-[390px] h-[540px] max-h-[82vh] bg-[#FFFDF9] rounded-3xl border-2 border-zinc-900 shadow-[8px_8px_0px_0px_#18181B] flex flex-col overflow-hidden animate-fadeIn">
          
          <div className="bg-gradient-to-r from-brand-300 via-amber-200 to-yellow-100 p-3.5 border-b-2 border-zinc-900 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <BrandStamp className="w-8 h-8" />
                <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
              </div>
              <div>
                <h4 className="font-heading font-black text-xs sm:text-sm text-charcoal-900 leading-tight">
                  Tư Vấn Lớp Vẽ Số Không
                </h4>
                <p className="text-[10px] font-semibold text-emerald-800 flex items-center gap-1">
                  <span>●</span> Trực tuyến • Hỗ trợ 5 CS HN &amp; HP
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                title="Bắt đầu lại cuộc trò chuyện"
                className="p-1.5 text-charcoal-700 hover:text-charcoal-900 hover:bg-amber-300/60 rounded-lg transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Thu nhỏ cửa sổ chat"
                className="p-1.5 text-charcoal-700 hover:text-charcoal-900 hover:bg-amber-300/60 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-amber-100/80 py-1.5 px-3 border-b border-amber-200 text-[11px] text-amber-950 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 font-semibold truncate">
              <Sparkles className="w-3 h-3 text-amber-600 flex-shrink-0" />
              Học thử 0đ (2h) · Tối đa 10 bạn/lớp
            </span>
            {!leadFormSubmitted && (
              <button
                type="button"
                onClick={() => setIsLeadDrawerOpen((prev) => !prev)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors flex-shrink-0 ${
                  isLeadDrawerOpen
                    ? 'bg-charcoal-900 text-amber-300 border-charcoal-900'
                    : 'bg-white hover:bg-amber-200/70 text-charcoal-900 border-amber-300'
                }`}
              >
                {isLeadDrawerOpen ? 'Ẩn phiếu' : 'Đặt lịch 0đ'}
              </button>
            )}
          </div>

          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg, mIdx) => {
              const isLatestBotMsg = msg.sender === 'bot' && mIdx === messages.length - 1;
              return (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[88%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-charcoal-900 text-amber-100 rounded-br-xs shadow-sm font-medium'
                      : 'bg-white text-charcoal-800 rounded-bl-xs border border-amber-200/90 shadow-sm'
                  }`}
                >
                  {renderFormattedText(msg.text)}

                  {isLatestBotMsg && msg.branchOptions && !leadFormSubmitted && (
                    <div className="mt-2.5 pt-2 border-t border-amber-200/80">
                      <p className="text-[11px] font-bold text-amber-950 mb-1.5 flex items-center gap-1">
                        <span>📍</span> Bấm chọn nhanh cơ sở bạn muốn học:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.branchOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSendMessage(opt.name)}
                            className="text-[11px] bg-amber-50 hover:bg-amber-200 text-charcoal-900 border border-amber-300 font-semibold px-2.5 py-1 rounded-lg transition-all shadow-2xs active:scale-95 text-left"
                          >
                            {opt.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {isLatestBotMsg && msg.showLeadCard && !leadFormSubmitted && !isLeadDrawerOpen && (
                    <div className="mt-2.5 pt-2 border-t border-amber-100">
                      <button
                        type="button"
                        onClick={() => setIsLeadDrawerOpen(true)}
                        className="w-full py-1.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-[11px] flex items-center justify-between transition-colors"
                      >
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                          Mở phiếu giữ suất học thử (0đ)
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-700" />
                      </button>
                    </div>
                  )}

                  {isLatestBotMsg && msg.quickReplies && !leadFormSubmitted && (
                    <div className="mt-2.5 pt-2 border-t border-amber-100/90">
                      <div className="flex flex-wrap gap-1.5">
                        {msg.quickReplies.map((replyText, rIdx) => (
                          <button
                            key={rIdx}
                            type="button"
                            onClick={() => handleSendMessage(replyText)}
                            className="text-[11px] bg-stone-50 hover:bg-amber-100 text-charcoal-800 border border-stone-200/90 hover:border-amber-300 font-medium px-2.5 py-1 rounded-full transition-all active:scale-95"
                          >
                            {replyText}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-stone-500 text-xs p-2">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce"></span>
                </span>
                <span className="text-[11px] italic">Tư vấn viên đang soạn tin...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {isLeadDrawerOpen && !leadFormSubmitted && (
            <div className="p-3 bg-amber-50/95 border-t-2 border-amber-300 shadow-inner animate-fadeIn">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 text-amber-950 font-heading font-black text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  Phiếu giữ suất học thử 0đ (02 tiếng)
                </div>
                <button
                  type="button"
                  onClick={() => setIsLeadDrawerOpen(false)}
                  className="p-1 text-charcoal-500 hover:text-charcoal-900 rounded-md hover:bg-amber-200/60"
                  aria-label="Đóng phiếu đăng ký"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <form onSubmit={handleMiniLeadSubmit} className="space-y-1.5">
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="text"
                    placeholder="Tên bé / Phụ huynh"
                    value={leadFormData.name}
                    onChange={(e) => setLeadFormData({ ...leadFormData, name: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-amber-300 text-xs outline-none bg-white focus:border-zinc-900"
                  />
                  <input
                    type="tel"
                    placeholder="SĐT / Zalo *"
                    required
                    value={leadFormData.phone}
                    onChange={(e) => setLeadFormData({ ...leadFormData, phone: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-amber-300 text-xs outline-none bg-white focus:border-zinc-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setLeadFormData({ ...leadFormData, audience: 'kids' })}
                    className={`py-1 px-1.5 rounded-lg border font-bold transition-all text-center ${
                      leadFormData.audience === 'kids'
                        ? 'bg-amber-400 text-charcoal-900 border-zinc-900'
                        : 'bg-white text-charcoal-700 border-stone-200'
                    }`}
                  >
                    🎨 Lớp Bé (4–15t)
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeadFormData({ ...leadFormData, audience: 'adults' })}
                    className={`py-1 px-1.5 rounded-lg border font-bold transition-all text-center ${
                      leadFormData.audience === 'adults'
                        ? 'bg-stone-900 text-amber-300 border-stone-900'
                        : 'bg-white text-charcoal-700 border-stone-200'
                    }`}
                  >
                    🖌️ Người Lớn (16+)
                  </button>
                </div>

                <select
                  value={leadFormData.branch}
                  onChange={(e) => setLeadFormData({ ...leadFormData, branch: e.target.value })}
                  className="w-full px-2 py-1.5 rounded-lg border border-amber-300 text-[11px] outline-none bg-white"
                >
                  {STUDIO_BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.optionLabel}
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="w-full py-1.5 bg-charcoal-900 hover:bg-charcoal-800 text-amber-300 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5 uppercase tracking-wide"
                >
                  <span>Xác nhận giữ suất học thử (0đ)</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </form>
            </div>
          )}

          {messages.length === 1 && !isLeadDrawerOpen && (
            <div className="p-2 bg-amber-50/50 border-t border-amber-200/70 overflow-x-auto flex gap-1.5 no-scrollbar">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="px-2.5 py-1 bg-white hover:bg-amber-100 text-charcoal-800 text-[11px] font-semibold rounded-full border border-amber-200 whitespace-nowrap transition-colors flex-shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <div className="p-3 bg-white border-t border-amber-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Nhắn câu hỏi hoặc số điện thoại..."
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-stone-300 outline-none focus:border-zinc-900 bg-stone-50/60"
              />

              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="w-9 h-9 rounded-xl bg-brand-400 hover:bg-brand-300 disabled:opacity-50 text-charcoal-900 flex items-center justify-center transition-all flex-shrink-0 shadow-sm border border-zinc-900"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[10px] text-charcoal-500 mt-1.5 px-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                Bảo mật 100%
              </span>
              <span>Hotline: <strong className="text-charcoal-800">{STUDIO_BRAND.hotlineDisplay}</strong></span>
            </div>
          </div>

        </div>
      )}
    </>
  );
};
