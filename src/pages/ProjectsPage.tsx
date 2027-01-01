import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';

type ProjectFilter = 'Tất cả' | CaseStudy['category'];

const PROJECT_FILTERS: ProjectFilter[] = [
  'Tất cả',
  'Quản trị vận hành',
  'Sản phẩm Web',
  'Thương mại & Dịch vụ',
];

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>('Tất cả');

  const filteredProjects =
    selectedFilter === 'Tất cả'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selectedFilter);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Page Header + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E4E4E7]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1D4ED8]">
              Dự án tiêu biểu · Product Case Studies
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.15] text-[#111113]">
              Câu chuyện phía sau từng sản phẩm đã bàn giao
            </h1>
            <p className="mt-4 text-base text-[#52525B] leading-relaxed">
              Mỗi dự án được trình bày theo cấu trúc vấn đề thực tế, quyết định thiết kế, kiến trúc
              kỹ thuật và tác động đo lường sau khi vận hành.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc dự án theo lĩnh vực"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F4F5] border border-[#E4E4E7] rounded-lg self-start md:self-end"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Case Study Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const isFeaturedLead = index === 0 && filteredProjects.length > 1;
            const detailPath = `/du-an/${project.id}`;

            return (
              <article
                key={project.id}
                className={`group bg-white border border-[#E4E4E7] rounded-xl overflow-hidden transition-colors duration-150 hover:border-[#A1A1AA] ${
                  isFeaturedLead ? 'lg:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                }`}
              >
                <a
                  href={detailPath}
                  onClick={(event) => handleLinkClick(event, detailPath)}
                  className={`block overflow-hidden bg-[#F4F4F5] ${
                    isFeaturedLead ? 'lg:col-span-7' : ''
                  }`}
                  aria-label={`Đọc câu chuyện dự án ${project.title}`}
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                      isFeaturedLead ? 'aspect-[4/3] lg:h-full' : 'aspect-[4/3]'
                    }`}
                  />
                </a>

                <div
                  className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                    isFeaturedLead ? 'lg:col-span-5' : 'flex-1'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.client}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#111113]">
                      <a
                        href={detailPath}
                        onClick={(event) => handleLinkClick(event, detailPath)}
                        className="hover:text-[#1D4ED8] transition-colors duration-150"
                      >
                        {project.title}
                      </a>
                    </h2>

                    <p className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-5 border-t border-[#E4E4E7]">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#111113] tabular-nums">
                        {project.headlineMetric}
                      </p>
                      <p className="text-xs text-[#52525B] tabular-nums">
                        {project.secondaryMetric}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <span className="text-xs font-mono text-[#71717A] truncate">
                        {project.stack.slice(0, 3).join(' · ')}
                      </span>
                      <a
                        href={detailPath}
                        onClick={(event) => handleLinkClick(event, detailPath)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <span>Đọc câu chuyện</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Attributable Client Testimonial */}
        {CASE_STUDIES[0].testimonial && (
          <figure className="mt-12 p-6 sm:p-8 bg-white border border-[#E4E4E7] rounded-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <blockquote className="lg:col-span-8 text-base sm:text-lg text-[#111113] leading-relaxed font-medium">
              “{CASE_STUDIES[0].testimonial.quote}”
            </blockquote>
            <figcaption className="lg:col-span-4 lg:text-right space-y-1 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#E4E4E7]">
              <p className="text-sm font-semibold text-[#111113]">
                {CASE_STUDIES[0].testimonial.author}
              </p>
              <p className="text-xs text-[#52525B]">
                {CASE_STUDIES[0].testimonial.role} · {CASE_STUDIES[0].testimonial.company}
              </p>
            </figcaption>
          </figure>
        )}

        {/* Quiet Bottom CTA */}
        <div className="mt-12 pt-10 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-lg font-semibold text-[#111113]">
              Bạn đang có bài toán tương tự cần giải quyết bằng Web App?
            </p>
            <p className="text-sm text-[#52525B]">
              Nhắn trực tiếp qua Zalo, SĐT hoặc Gmail để trao đổi phương án phù hợp nhất.
            </p>
          </div>
          <a
            href="/lien-he"
            onClick={(event) => handleLinkClick(event, '/lien-he')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Trao đổi dự án</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
