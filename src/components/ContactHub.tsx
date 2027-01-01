import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT_CHANNELS, PROFILE_INFO } from '../data/siteContent';

interface ContactHubProps {
  prefillNote?: string;
  prefillTopic?: string;
  standalonePage?: boolean;
}

const INQUIRY_TOPICS = [
  'Làm Web App quản trị / theo yêu cầu',
  'Thiết kế Landing Page / Website chuẩn SEO',
  'Xây dựng MVP cho Startup',
  'Trao đổi cơ hội tuyển dụng',
] as const;

const TIMELINES = [
  'Cần triển khai trong 2–4 tuần',
  'Dự kiến trong 1–2 tháng',
  'Đang tham khảo & cần tư vấn giải pháp',
] as const;

export function ContactHub({
  prefillNote = '',
  prefillTopic = '',
  standalonePage = false,
}: ContactHubProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [senderName, setSenderName] = useState('');
  const [details, setDetails] = useState('');
  const [validationError, setValidationError] = useState('');
  const [briefCopied, setBriefCopied] = useState(false);

  useEffect(() => {
    if (prefillTopic) {
      setTopic(prefillTopic);
    }
    if (prefillNote) {
      setDetails(prefillNote);
    }
  }, [prefillNote, prefillTopic]);

  const handleCopyText = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      // Fallback when clipboard permission is unavailable
      setCopiedId(null);
    }
  };

  const buildBriefText = () => {
    const cleanName = senderName.trim() || 'Khách hàng / Đối tác';
    const cleanDetails =
      details.trim() ||
      'Mong muốn trao đổi chi tiết hơn về phạm vi công việc và báo giá dự kiến.';

    return [
      `Xin chào An, tôi là ${cleanName}.`,
      `Nhu cầu: ${topic}`,
      `Tiến độ dự kiến: ${timeline}`,
      `Mô tả ngắn: ${cleanDetails}`,
    ].join('\n');
  };

  const buildMailtoHref = () => {
    const subject = `[${topic}] — ${senderName.trim() || 'Liên hệ từ website'}`;
    const body = buildBriefText();
    return `mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyBrief = async () => {
    if (!details.trim() && !senderName.trim()) {
      setValidationError('Bạn hãy nhập tên hoặc vài dòng mô tả nhu cầu để nội dung gửi đi rõ ràng hơn.');
      return;
    }
    setValidationError('');
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setBriefCopied(true);
      window.setTimeout(() => setBriefCopied(false), 3200);
    } catch {
      setValidationError('Trình duyệt không hỗ trợ sao chép tự động. Bạn có thể gửi trực tiếp qua Gmail bên cạnh.');
    }
  };

  const handleMailClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!details.trim() && !senderName.trim()) {
      event.preventDefault();
      setValidationError('Bạn hãy nhập tên hoặc vài dòng mô tả ngắn trước khi mở Gmail.');
      return;
    }
    setValidationError('');
  };

  return (
    <section
      id="lien-he"
      className={
        standalonePage
          ? 'py-14 sm:py-20 bg-white'
          : 'py-20 sm:py-24 border-t border-[#E4E4E7] bg-white'
      }
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#1D4ED8]">
            Liên hệ trực tiếp · Không qua trung gian
          </p>
          {standalonePage ? (
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.15] text-[#111113]">
              Trao đổi bài toán dự án hoặc cơ hội tuyển dụng
            </h1>
          ) : (
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111113]">
              Trao đổi bài toán dự án hoặc cơ hội tuyển dụng
            </h2>
          )}
          <p className="mt-4 text-base text-[#52525B] leading-relaxed">
            Website không sử dụng giỏ hàng hay quy trình đặt mua rườm rà. Hãy chọn kênh thuận tiện
            nhất bên dưới để nhắn trực tiếp — tôi phản hồi trong vòng 2–4 giờ làm việc.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: 4 Direct Contact Channels (Zalo, Facebook, SĐT, Gmail) */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#111113]">
              4 kênh liên hệ trực tiếp
            </h3>

            <div className="divide-y divide-[#E4E4E7] border border-[#E4E4E7] rounded-xl bg-[#FAFAFA]">
              {CONTACT_CHANNELS.map((channel) => {
                const isCopied = copiedId === channel.id;
                return (
                  <div
                    key={channel.id}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#71717A]">
                        <span className="font-medium text-[#111113]">{channel.label}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[#52525B] truncate">{channel.handle}</span>
                      </div>
                      <p className="text-sm text-[#52525B] leading-relaxed">
                        {channel.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopyText(channel.copyValue, channel.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#52525B] bg-white border border-[#E4E4E7] rounded-md hover:text-[#111113] hover:border-[#A1A1AA] transition-colors duration-150 whitespace-nowrap shrink-0"
                        aria-label={`Sao chép ${channel.label}`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                            <span className="text-[#1D4ED8]">Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>

                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111113] bg-white border border-[#D4D4D8] rounded-md hover:border-[#111113] hover:bg-[#111113] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <span>{channel.actionText}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Zero-database Quick Brief Composer */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] space-y-6">
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-semibold text-[#111113]">
                  Soạn nhanh yêu cầu báo giá hoặc lịch trao đổi
                </h3>
                <p className="text-sm text-[#52525B]">
                  Điền nhanh 3 thông tin để tạo nội dung gửi thẳng qua Gmail hoặc sao chép dán vào
                  Zalo / Facebook (không lưu dữ liệu trên máy chủ).
                </p>
              </div>

              {/* Topic Selector */}
              <fieldset className="space-y-2.5">
                <legend className="text-xs font-medium text-[#52525B]">
                  Bạn đang quan tâm điều gì?
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {INQUIRY_TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3.5 py-2.5 text-left text-xs font-medium rounded-md border transition-colors duration-150 ${
                          active
                            ? 'bg-white border-[#1D4ED8] text-[#1D4ED8]'
                            : 'bg-white border-[#E4E4E7] text-[#52525B] hover:border-[#A1A1AA] hover:text-[#111113]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Name & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="sender-name" className="block text-xs font-medium text-[#52525B]">
                    Tên của bạn / Doanh nghiệp
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    value={senderName}
                    onChange={(event) => {
                      setSenderName(event.target.value);
                      if (validationError) setValidationError('');
                    }}
                    placeholder="Ví dụ: Minh Anh — Công ty ABC"
                    className="w-full px-3.5 py-2.5 text-sm text-[#111113] bg-white border border-[#D4D4D8] rounded-md placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="project-timeline" className="block text-xs font-medium text-[#52525B]">
                    Tiến độ mong muốn
                  </label>
                  <select
                    id="project-timeline"
                    value={timeline}
                    onChange={(event) => setTimeline(event.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-[#111113] bg-white border border-[#D4D4D8] rounded-md focus:border-[#1D4ED8] focus:outline-none"
                  >
                    {TIMELINES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project / Role description */}
              <div className="space-y-1.5">
                <label htmlFor="project-details" className="block text-xs font-medium text-[#52525B]">
                  Mô tả ngắn bài toán hoặc vị trí tuyển dụng
                </label>
                <textarea
                  id="project-details"
                  rows={4}
                  value={details}
                  onChange={(event) => {
                    setDetails(event.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Ví dụ: Cần làm Web App đặt lịch và quản lý khách hàng cho 2 chi nhánh spa, cần báo giá trọn gói và thời gian hoàn thiện..."
                  className="w-full px-3.5 py-2.5 text-sm text-[#111113] bg-white border border-[#D4D4D8] rounded-md placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none resize-y"
                />
              </div>

              {validationError && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {validationError}
                </p>
              )}

              {briefCopied && (
                <div
                  role="status"
                  className="p-3.5 rounded-md bg-white border border-[#1D4ED8]/30 text-xs text-[#111113] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span>Đã sao chép nội dung. Bạn có thể dán trực tiếp vào:</span>
                  <div className="flex items-center gap-3 font-medium text-[#1D4ED8]">
                    <a
                      href={PROFILE_INFO.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 whitespace-nowrap"
                    >
                      Mở Zalo
                    </a>
                    <a
                      href={PROFILE_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 whitespace-nowrap"
                    >
                      Mở Facebook
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={buildMailtoHref()}
                  onClick={handleMailClick}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Mở Gmail gửi ngay</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#111113] bg-white border border-[#D4D4D8] rounded-md hover:border-[#111113] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Sao chép để gửi Zalo / FB</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
