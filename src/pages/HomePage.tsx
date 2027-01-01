import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, HERO_METRICS, PROFILE_INFO } from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { ProductStoryReel } from '../components/ProductStoryReel';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  const featuredProjects = CASE_STUDIES.slice(0, 2);

  return (
    <>
      {/* HERO — Split-screen editorial narrative + full-width quantitative proof strip */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Core Proposition */}
            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="text-xs sm:text-[13px] text-[#52525B] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>{PROFILE_INFO.roleTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE_INFO.location}</span>
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold tracking-tight leading-[1.12] text-[#111113]">
                  Biến bài toán vận hành thành Web App tinh gọn, chạy nhanh và chuẩn SEO.
                </h1>

                <p className="mt-6 text-base sm:text-[17px] text-[#52525B] leading-[1.68] max-w-[60ch]">
                  Tôi là <strong className="font-semibold text-[#111113]">Nguyễn Kim An</strong> —
                  kỹ sư phần mềm tập trung vào sản phẩm. Tôi đồng hành cùng doanh nghiệp xây dựng
                  ứng dụng web may đo theo đúng quy trình thực tế, đồng thời sẵn sàng gia nhập các
                  đội ngũ kỹ thuật đề cao chất lượng giao diện và kỷ luật mã nguồn.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <a
                  href="/lien-he"
                  onClick={(event) => handleLinkClick(event, '/lien-he')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Trao đổi báo giá qua Zalo / Gmail</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/ho-so"
                  onClick={(event) => handleLinkClick(event, '/ho-so')}
                  className="inline-flex items-center justify-center sm:justify-start gap-1.5 py-2 text-sm font-medium text-[#111113] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Dành cho Nhà tuyển dụng</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Dominant Editorial Studio Photograph */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] overflow-hidden rounded-xl border border-[#E4E4E7] bg-white">
                <ResilientImage
                  src={PROFILE_INFO.heroImage}
                  alt="Không gian làm việc tối giản của kỹ sư sản phẩm Nguyễn Kim An với bản phác thảo kiến trúc Web App và máy tính xách tay"
                  fallbackTitle="Không gian thiết kế & lập trình sản phẩm"
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Quantitative Proof Strip Below Hero Split */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-[#E4E4E7] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1.5">
                <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111113] tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-[13px] text-[#52525B] leading-relaxed">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANIMATED PRODUCT STORYTELLING REEL */}
      <ProductStoryReel />

      {/* SELECTED WORKS PREVIEW — Directing into dedicated /du-an sub-page */}
      <section className="py-20 sm:py-24 border-t border-[#E4E4E7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#1D4ED8]">Dự án tiêu biểu</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111113]">
                Từ bài toán thực tế đến kết quả đo lường
              </h2>
            </div>

            <a
              href="/du-an"
              onClick={(event) => handleLinkClick(event, '/du-an')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111113] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Xem tất cả {CASE_STUDIES.length} dự án</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-white border border-[#E4E4E7] rounded-xl overflow-hidden flex flex-col hover:border-[#A1A1AA] transition-colors duration-150"
              >
                <a
                  href={`/du-an/${project.id}`}
                  onClick={(event) => handleLinkClick(event, `/du-an/${project.id}`)}
                  className="block overflow-hidden bg-[#F4F4F5]"
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </a>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#71717A]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.client}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#111113]">
                      <a
                        href={`/du-an/${project.id}`}
                        onClick={(event) => handleLinkClick(event, `/du-an/${project.id}`)}
                        className="hover:text-[#1D4ED8] transition-colors duration-150"
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="text-sm text-[#52525B] leading-relaxed">{project.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-4">
                    <span className="text-xs sm:text-sm font-semibold text-[#111113] tabular-nums">
                      {project.headlineMetric}
                    </span>
                    <a
                      href={`/du-an/${project.id}`}
                      onClick={(event) => handleLinkClick(event, `/du-an/${project.id}`)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap shrink-0"
                    >
                      <span>Chi tiết</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DUAL-AUDIENCE ROUTING STRIP — Clean navigation to Services or Recruiter Dossier */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E4E4E7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-7 sm:p-8 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#1D4ED8]">Dành cho Doanh nghiệp & Startup</p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111113]">
                Cần xây dựng Web App hoặc Website chuẩn SEO?
              </h2>
              <p className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                Xem chi tiết 4 hạng mục dịch vụ, quy trình triển khai minh bạch và trao đổi báo giá
                trực tiếp qua Zalo, Facebook, SĐT hoặc Gmail.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/dich-vu"
                onClick={(event) => handleLinkClick(event, '/dich-vu')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Khám phá dịch vụ</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/lien-he"
                onClick={(event) => handleLinkClick(event, '/lien-he')}
                className="text-sm font-medium text-[#111113] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Nhận báo giá ngay →
              </a>
            </div>
          </div>

          <div className="p-7 sm:p-8 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#52525B]">Dành cho Nhà tuyển dụng & Tech Lead</p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111113]">
                Tìm hiểu hồ sơ kỹ sư & kinh nghiệm dự án
              </h2>
              <p className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                Xem đầy đủ quá trình làm việc, năng lực React / TypeScript / Full-Stack và các tiêu
                chuẩn chất lượng kỹ thuật tôi áp dụng mỗi ngày.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/ho-so"
                onClick={(event) => handleLinkClick(event, '/ho-so')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#111113] bg-white border border-[#D4D4D8] rounded-md hover:border-[#111113] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Xem hồ sơ năng lực</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
