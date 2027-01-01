import { useEffect, useRef, useState } from 'react';
import { Check, Pause, Play, RotateCcw } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/siteContent';

const SCENE_DURATION_MS = 6000;
const TOTAL_SCENES = STORY_CHAPTERS.length;

function formatSeconds(ms: number): string {
  const totalSec = Math.min(Math.floor(ms / 1000), (TOTAL_SCENES * SCENE_DURATION_MS) / 1000);
  return `00:${String(totalSec).padStart(2, '0')}`;
}

export function ProductStoryReel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);

  // Respect prefers-reduced-motion automatically
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsPlaying(false);
    }
  }, []);

  // Only advance automatically while section is visible in viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Smooth requestAnimationFrame timeline for the 3-act short product film
  useEffect(() => {
    if (!isPlaying || !isInView) return;

    let frameId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const delta = Math.min(now - lastTimestamp, 100);
      lastTimestamp = now;

      setSceneProgress((prev) => {
        const next = prev + delta / SCENE_DURATION_MS;
        if (next >= 1) {
          setActiveIndex((current) => (current + 1) % TOTAL_SCENES);
          return 0;
        }
        return next;
      });

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPlaying, isInView]);

  const handleSelectScene = (index: number) => {
    setActiveIndex(index);
    setSceneProgress(0);
    setReplaySeed((seed) => seed + 1);
  };

  const handleReplay = () => {
    setActiveIndex(0);
    setSceneProgress(0);
    setIsPlaying(true);
    setReplaySeed((seed) => seed + 1);
  };

  const elapsedMs = (activeIndex + sceneProgress) * SCENE_DURATION_MS;
  const totalMs = TOTAL_SCENES * SCENE_DURATION_MS;
  const stagePausedClass = !isPlaying ? 'story-paused' : '';

  return (
    <section
      id="cau-chuyen"
      ref={sectionRef}
      className="py-20 sm:py-24 bg-white border-t border-[#E4E4E7]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#1D4ED8]">
            Product Storytelling · Phim ngắn tương tác 18 giây
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111113]">
            Không bán giao diện dựng sẵn. Tôi giải bài toán bằng phần mềm vừa vặn.
          </h2>
          <p className="mt-4 text-base text-[#52525B] leading-relaxed">
            Xem trực quan cách một quy trình rời rạc được chuyển hóa thành Web App tinh gọn qua 3
            chặng. Nhấp vào từng chương bất kỳ để xem cận cảnh.
          </p>
        </div>

        {/* Main 2-Column Interactive Storyboard + Synchronized Editorial Chapters */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Columns: Animated Short Film Stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] overflow-hidden">
              {/* Film Header Strip */}
              <div className="px-5 py-3 bg-white border-b border-[#E4E4E7] flex items-center justify-between gap-4 text-xs text-[#52525B]">
                <span className="font-medium text-[#111113] truncate">
                  Cảnh {STORY_CHAPTERS[activeIndex].number} / 03 —{' '}
                  {activeIndex === 0
                    ? 'Điểm nghẽn vận hành'
                    : activeIndex === 1
                      ? 'Thiết kế luồng tối giản'
                      : 'Kiến trúc mở rộng & SEO'}
                </span>
                <span className="font-mono text-[#71717A] tabular-nums shrink-0">
                  {formatSeconds(elapsedMs)} / {formatSeconds(totalMs)}
                </span>
              </div>

              {/* Animated Visual Viewport (16:10) */}
              <div
                key={`${activeIndex}-${replaySeed}`}
                className={`relative aspect-[16/11] sm:aspect-[16/10] p-5 sm:p-8 flex items-center justify-center overflow-hidden bg-[radial-gradient(#D4D4D8_1px,transparent_1px)] [background-size:20px_20px] ${stagePausedClass}`}
              >
                {/* SCENE 01: Fragmented Workflow Bottleneck */}
                {activeIndex === 0 && (
                  <div className="w-full max-w-[520px] space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                      {/* Fragment A: Disconnected Spreadsheet */}
                      <div
                        className="story-enter story-drift-a bg-white border border-[#D4D4D8] rounded-lg p-4 shadow-xs space-y-2.5"
                        style={{ animationDelay: '0.05s' }}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#71717A]">
                          <span>Lich_kham_T12_v4.xlsx</span>
                          <span>428 dòng</span>
                        </div>
                        <div className="space-y-1.5 text-xs">
                          <div className="grid grid-cols-3 gap-2 py-1 border-b border-[#F4F4F5] text-[#52525B]">
                            <span className="font-mono tabular-nums">14:00</span>
                            <span className="col-span-2 truncate text-[#111113]">
                              Trùng lịch BS. Minh
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 py-1 text-[#71717A]">
                            <span className="font-mono tabular-nums">14:00</span>
                            <span className="col-span-2 truncate">Chưa cập nhật chi nhánh 2</span>
                          </div>
                        </div>
                      </div>

                      {/* Fragment B: Scattered Chat Messages */}
                      <div
                        className="story-enter story-drift-b bg-white border border-[#D4D4D8] rounded-lg p-4 shadow-xs space-y-2.5 sm:mt-5"
                        style={{ animationDelay: '0.2s' }}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#71717A]">
                          <span>Nhóm Zalo nội bộ</span>
                          <span>+28 tin chưa đọc</span>
                        </div>
                        <p className="text-xs text-[#111113] leading-relaxed">
                          “Em ơi gửi lại file báo giá tháng trước của anh Hùng giúp chị, tìm không
                          ra trong nhóm…”
                        </p>
                        <p className="text-[11px] text-[#71717A]">Lễ tân · 14:02</p>
                      </div>
                    </div>

                    {/* Bottleneck Diagnosis Bar */}
                    <div
                      className="story-enter bg-white border border-[#E4E4E7] rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      style={{ animationDelay: '0.45s' }}
                    >
                      <span className="text-xs font-medium text-[#111113]">
                        Hệ quả thường gặp khi vận hành thủ công
                      </span>
                      <span className="font-mono text-xs text-[#B91C1C] tabular-nums">
                        6 phút tra cứu · 35% sót lịch hẹn
                      </span>
                    </div>
                  </div>
                )}

                {/* SCENE 02: Minimalist Web App Flow Choreography */}
                {activeIndex === 1 && (
                  <div className="w-full max-w-[530px] bg-white border border-[#D4D4D8] rounded-xl shadow-xs overflow-hidden story-enter">
                    {/* Minimalist App Header */}
                    <div className="px-4 py-2.5 border-b border-[#E4E4E7] flex items-center justify-between text-xs">
                      <span className="font-display font-semibold text-[#111113]">
                        Bảng điều phối ngày
                      </span>
                      <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                        Phản hồi 85ms · 3 bước hoàn tất
                      </span>
                    </div>

                    {/* Clean Structured Rows */}
                    <div className="p-4 space-y-2.5">
                      <div
                        className="story-slide flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[#F4F4F5] bg-[#FAFAFA]"
                        style={{ animationDelay: '0.15s' }}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-xs text-[#71717A] tabular-nums">
                            09:00
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-[#111113] truncate">
                            Nguyễn Lan Anh · Khám định kỳ
                          </span>
                        </div>
                        <span className="text-[11px] text-[#52525B] shrink-0">Đã hoàn tất</span>
                      </div>

                      {/* Focused Action Row with Animated Confirmation */}
                      <div
                        className="story-slide relative flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg border border-[#1D4ED8]/40 bg-[#F8FAFC]"
                        style={{ animationDelay: '0.32s' }}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                            10:30
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-[#111113] truncate">
                              Trần Hoàng Nam · Tư vấn phác đồ
                            </p>
                            <p className="text-[11px] text-[#52525B] truncate">
                              BS. Minh · Phòng 02 · Không trùng lịch
                            </p>
                          </div>
                        </div>

                        <div className="relative shrink-0">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1D4ED8] text-white text-[11px] font-medium whitespace-nowrap">
                            <Check
                              className="w-3 h-3 story-confirm-reveal"
                              aria-hidden="true"
                            />
                            <span>Xác nhận lịch</span>
                          </span>

                          {/* Animated Pointer Indicator */}
                          <svg
                            viewBox="0 0 20 20"
                            aria-hidden="true"
                            className="story-cursor w-5 h-5 absolute -bottom-3 -right-2 text-[#111113] drop-shadow-xs pointer-events-none"
                          >
                            <path
                              d="M3 2l12 7.5-5.2 1.2L7.5 16 3 2z"
                              fill="currentColor"
                              stroke="#FFFFFF"
                              strokeWidth="1.2"
                            />
                          </svg>
                        </div>
                      </div>

                      <div
                        className="story-slide flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[#F4F4F5] bg-[#FAFAFA]"
                        style={{ animationDelay: '0.48s' }}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-xs text-[#71717A] tabular-nums">
                            14:00
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-[#111113] truncate">
                            Lê Minh Khôi · Tái khám sau 30 ngày
                          </span>
                        </div>
                        <span className="text-[11px] text-[#52525B] shrink-0">Chờ tiếp nhận</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 03: Clean Modular Architecture & SEO Growth Curve */}
                {activeIndex === 2 && (
                  <div className="w-full max-w-[540px] grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                    {/* Modular Architecture Stack */}
                    <div className="sm:col-span-6 space-y-2.5 flex flex-col justify-center">
                      <div
                        className="story-slide bg-white border border-[#E4E4E7] rounded-lg p-3.5"
                        style={{ animationDelay: '0.08s' }}
                      >
                        <p className="font-mono text-[11px] text-[#1D4ED8]">01 · Frontend</p>
                        <p className="text-xs font-semibold text-[#111113] mt-0.5">
                          React + TypeScript mô-đun hóa
                        </p>
                      </div>
                      <div
                        className="story-slide bg-white border border-[#E4E4E7] rounded-lg p-3.5"
                        style={{ animationDelay: '0.22s' }}
                      >
                        <p className="font-mono text-[11px] text-[#1D4ED8]">02 · SEO & Tốc độ</p>
                        <p className="text-xs font-semibold text-[#111113] mt-0.5">
                          Semantic HTML · Schema.org · Core Web Vitals
                        </p>
                      </div>
                      <div
                        className="story-slide bg-white border border-[#E4E4E7] rounded-lg p-3.5"
                        style={{ animationDelay: '0.36s' }}
                      >
                        <p className="font-mono text-[11px] text-[#1D4ED8]">03 · Chuyển giao</p>
                        <p className="text-xs font-semibold text-[#111113] mt-0.5">
                          100% mã nguồn sạch, sẵn sàng mở rộng
                        </p>
                      </div>
                    </div>

                    {/* Animated Growth & Lighthouse Proof Chart */}
                    <div
                      className="sm:col-span-6 story-enter bg-white border border-[#E4E4E7] rounded-lg p-4 flex flex-col justify-between gap-4"
                      style={{ animationDelay: '0.18s' }}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-medium text-[#111113]">
                          Hiệu quả vận hành & SEO
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                          98/100
                        </span>
                      </div>

                      <svg
                        viewBox="0 0 240 110"
                        className="w-full h-24 overflow-visible"
                        role="img"
                        aria-label="Biểu đồ minh họa tăng trưởng lưu lượng tự nhiên và hiệu năng sau khi tối ưu kiến trúc"
                      >
                        <line
                          x1="0"
                          y1="95"
                          x2="240"
                          y2="95"
                          stroke="#E4E4E7"
                          strokeWidth="1"
                        />
                        <line
                          x1="0"
                          y1="55"
                          x2="240"
                          y2="55"
                          stroke="#F4F4F5"
                          strokeWidth="1"
                        />
                        <line
                          x1="0"
                          y1="15"
                          x2="240"
                          y2="15"
                          stroke="#F4F4F5"
                          strokeWidth="1"
                        />
                        <path
                          d="M 6 88 C 52 84, 86 68, 128 48 C 168 29, 200 20, 234 12"
                          fill="none"
                          stroke="#1D4ED8"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          className="story-draw"
                        />
                        <circle
                          cx="234"
                          cy="12"
                          r="4"
                          fill="#1D4ED8"
                          className="story-enter"
                          style={{ animationDelay: '1.15s' }}
                        />
                      </svg>

                      <div className="pt-2 border-t border-[#F4F4F5] flex items-center justify-between text-[11px] text-[#52525B] font-mono tabular-nums">
                        <span>Tải trang &lt; 1.2s</span>
                        <span className="text-[#111113] font-medium">+145% liên hệ</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Film Playback Controls & Interactive Chapter Progress Bars */}
              <div className="px-5 py-4 bg-white border-t border-[#E4E4E7] space-y-3.5">
                {/* 3 Segmented Scene Progress Tracks (Compositor scaleX) */}
                <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Chọn cảnh câu chuyện">
                  {STORY_CHAPTERS.map((chapter, index) => {
                    const fillScale =
                      index < activeIndex ? 1 : index === activeIndex ? sceneProgress : 0;
                    const isCurrent = index === activeIndex;

                    return (
                      <button
                        key={chapter.number}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => handleSelectScene(index)}
                        className="group text-left space-y-1.5 py-1 focus-visible:outline-none"
                      >
                        <div className="h-1 w-full bg-[#E4E4E7] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#1D4ED8] origin-left will-change-transform"
                            style={{ transform: `scaleX(${fillScale})` }}
                          />
                        </div>
                        <p
                          className={`text-[11px] font-medium truncate transition-colors duration-150 ${
                            isCurrent
                              ? 'text-[#111113]'
                              : 'text-[#71717A] group-hover:text-[#111113]'
                          }`}
                        >
                          {chapter.number}.{' '}
                          {index === 0
                            ? 'Bài toán thực tế'
                            : index === 1
                              ? 'Giao diện tối giản'
                              : 'Kiến trúc & SEO'}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Play/Pause & Replay Controls */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#111113] bg-[#FAFAFA] border border-[#E4E4E7] rounded-md hover:border-[#A1A1AA] transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Tạm dừng</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Phát tiếp</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#52525B] bg-white border border-[#E4E4E7] rounded-md hover:text-[#111113] hover:border-[#A1A1AA] transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Xem lại</span>
                    </button>
                  </div>

                  <span className="text-[11px] text-[#71717A] hidden sm:inline">
                    Nhấp từng chương bên cạnh để chuyển cảnh
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Synchronized Interactive Editorial Chapters (Always Readable in DOM for SEO) */}
          <div className="lg:col-span-5 divide-y divide-[#E4E4E7] border-t border-[#E4E4E7] lg:border-t-0">
            {STORY_CHAPTERS.map((chapter, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={chapter.number}
                  className="py-6 first:pt-6 lg:first:pt-0 last:pb-0"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectScene(index)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full text-left p-4 -mx-4 rounded-xl transition-colors duration-150 space-y-2.5 ${
                      isActive
                        ? 'bg-[#FAFAFA] ring-1 ring-[#E4E4E7]'
                        : 'hover:bg-[#FAFAFA]/70 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          isActive ? 'text-[#1D4ED8]' : 'text-[#71717A]'
                        }`}
                      >
                        Chương {chapter.number}
                      </span>
                      {isActive && (
                        <span className="text-[11px] font-medium text-[#1D4ED8]">
                          Đang trình chiếu
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#111113]">
                      {chapter.title}
                    </h3>

                    <p className="text-sm font-medium text-[#111113] leading-relaxed">
                      {chapter.lead}
                    </p>

                    <p className="text-sm text-[#52525B] leading-[1.68]">{chapter.body}</p>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
