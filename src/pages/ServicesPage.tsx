import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, PROCESS_STEPS, SERVICES } from '../data/siteContent';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export function ServicesPage({
  onNavigate,
  onSelectServiceForQuote,
}: ServicesPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      {/* Services Header & 4 Pillars */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl pb-10 border-b border-[#E4E4E7]">
            <p className="text-xs font-medium text-[#1D4ED8]">
              Dịch vụ phát triển Web App theo yêu cầu
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.15] text-[#111113]">
              Giải pháp may đo cho từng giai đoạn tăng trưởng
            </h1>
            <p className="mt-4 text-base text-[#52525B] leading-relaxed">
              Không giỏ hàng, không gói dịch vụ rập khuôn. Tôi tư vấn phạm vi vừa đủ để sản phẩm
              sớm đi vào vận hành, báo giá rõ ràng từng hạng mục trước khi bắt đầu.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <article
                key={service.number}
                className="p-6 sm:p-8 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#71717A]">
                    <span className="font-mono font-medium text-[#1D4ED8] tabular-nums">
                      {service.number}
                    </span>
                    <span>Thời gian dự kiến: {service.typicalTimeline}</span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl font-semibold tracking-tight text-[#111113]">
                      {service.title}
                    </h2>
                    <p className="text-xs text-[#71717A]">{service.audience}</p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 pt-2 text-sm text-[#111113]">
                    {service.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <span className="text-[#1D4ED8] select-none" aria-hidden="true">
                          –
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#E4E4E7] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#71717A]">Báo giá theo phạm vi thực tế</span>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111113] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Hỏi báo giá hạng mục này</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent 4-Step Workflow */}
      <section className="py-16 sm:py-20 border-t border-[#E4E4E7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8]">Quy trình triển khai</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111113]">
                Minh bạch từng bước trước khi thanh toán
              </h2>
            </div>
            <a
              href="/lien-he"
              onClick={(event) => handleLinkClick(event, '/lien-he')}
              className="text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Bắt đầu từ Bước 01 miễn phí →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="space-y-2.5">
                <p className="font-mono text-xs font-medium text-[#71717A] tabular-nums">
                  {item.step}
                </p>
                <h3 className="font-display text-base font-semibold text-[#111113]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E4E4E7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-medium text-[#1D4ED8]">Câu hỏi thường gặp</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111113]">
              Giải đáp nhanh trước khi trao đổi báo giá
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-medium text-[#111113]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#71717A] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#111113]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
