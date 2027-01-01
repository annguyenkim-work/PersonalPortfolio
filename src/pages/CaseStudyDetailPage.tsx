import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';

interface CaseStudyDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onDiscussProject: (projectTitle: string) => void;
}

export function CaseStudyDetailPage({
  slug,
  onNavigate,
  onDiscussProject,
}: CaseStudyDetailPageProps) {
  const currentIndex = CASE_STUDIES.findIndex((item) => item.id === slug);
  const study: CaseStudy = CASE_STUDIES[currentIndex >= 0 ? currentIndex : 0];
  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="py-12 sm:py-16">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 space-y-12">
        {/* Back Breadcrumb */}
        <div>
          <a
            href="/du-an"
            onClick={(event) => handleLinkClick(event, '/du-an')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52525B] hover:text-[#111113] transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Quay lại danh sách dự án</span>
          </a>
        </div>

        {/* Title & Metadata Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A]">
            <span className="font-medium text-[#1D4ED8]">{study.category}</span>
            <span aria-hidden="true">·</span>
            <span>{study.client}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{study.year}</span>
            <span aria-hidden="true">·</span>
            <span>{study.timeline}</span>
          </div>

          <h1 className="font-display text-[clamp(2rem,3.8vw,3rem)] font-semibold tracking-tight leading-[1.14] text-[#111113]">
            {study.title}
          </h1>

          <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-3xl">
            {study.subtitle}
          </p>
        </header>

        {/* Hero Visual */}
        <div className="overflow-hidden rounded-xl border border-[#E4E4E7] bg-white">
          <ResilientImage
            src={study.image}
            alt={study.imageAlt}
            fallbackTitle={study.title}
            className="w-full aspect-[4/3] object-cover"
            priority
          />
        </div>

        {/* Quantified Results Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#E4E4E7]">
          <div className="space-y-1">
            <p className="text-xs text-[#71717A]">Tác động chính</p>
            <p className="text-base font-semibold text-[#111113] tabular-nums">
              {study.headlineMetric}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-[#71717A]">Hiệu quả bền vững</p>
            <p className="text-base font-semibold text-[#111113] tabular-nums">
              {study.secondaryMetric}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-[#71717A]">Vai trò đảm nhiệm</p>
            <p className="text-base font-medium text-[#111113]">{study.role}</p>
          </div>
        </div>

        {/* 4-Chapter Product Storytelling Narrative */}
        <div className="divide-y divide-[#E4E4E7]">
          <section className="py-8 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-lg font-semibold text-[#111113]">
              <span className="font-mono text-xs text-[#71717A] mr-2 tabular-nums">01.</span>
              Bài toán thực tế
            </h2>
            <p className="md:col-span-8 text-[15px] sm:text-base text-[#52525B] leading-[1.75]">
              {study.story.problem}
            </p>
          </section>

          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-lg font-semibold text-[#111113]">
              <span className="font-mono text-xs text-[#71717A] mr-2 tabular-nums">02.</span>
              Cách tiếp cận sản phẩm
            </h2>
            <p className="md:col-span-8 text-[15px] sm:text-base text-[#52525B] leading-[1.75]">
              {study.story.approach}
            </p>
          </section>

          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-lg font-semibold text-[#111113]">
              <span className="font-mono text-xs text-[#71717A] mr-2 tabular-nums">03.</span>
              Kiến trúc kỹ thuật
            </h2>
            <p className="md:col-span-8 text-[15px] sm:text-base text-[#52525B] leading-[1.75]">
              {study.story.architecture}
            </p>
          </section>

          <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-display text-lg font-semibold text-[#111113]">
              <span className="font-mono text-xs text-[#71717A] mr-2 tabular-nums">04.</span>
              Kết quả sau triển khai
            </h2>
            <p className="md:col-span-8 text-[15px] sm:text-base text-[#52525B] leading-[1.75]">
              {study.story.outcome}
            </p>
          </section>
        </div>

        {/* Deliverables & Tech Stack */}
        <div className="p-6 sm:p-8 bg-white border border-[#E4E4E7] rounded-xl grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-[#111113]">Hạng mục bàn giao</h2>
            <ul className="space-y-2 text-sm text-[#52525B]">
              {study.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[#111113]">
                  <span className="text-[#1D4ED8] select-none" aria-hidden="true">
                    –
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-[#111113]">Công nghệ sử dụng</h2>
            <p className="font-mono text-sm text-[#111113] leading-relaxed">
              {study.stack.join(' · ')}
            </p>
          </div>
        </div>

        {/* Testimonial if available */}
        {study.testimonial && (
          <figure className="p-6 sm:p-8 bg-white border border-[#E4E4E7] rounded-xl space-y-4">
            <blockquote className="text-base sm:text-lg font-medium text-[#111113] leading-relaxed">
              “{study.testimonial.quote}”
            </blockquote>
            <figcaption className="text-xs text-[#52525B]">
              <strong className="font-semibold text-[#111113]">{study.testimonial.author}</strong> ·{' '}
              {study.testimonial.role}, {study.testimonial.company}
            </figcaption>
          </figure>
        )}

        {/* Action & Next Project Navigation */}
        <div className="pt-8 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => onDiscussProject(study.title)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Trao đổi bài toán tương tự</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          {nextStudy && nextStudy.id !== study.id && (
            <a
              href={`/du-an/${nextStudy.id}`}
              onClick={(event) => handleLinkClick(event, `/du-an/${nextStudy.id}`)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#111113] hover:text-[#1D4ED8] transition-colors duration-150"
            >
              <span className="truncate max-w-[260px]">Tiếp theo: {nextStudy.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
