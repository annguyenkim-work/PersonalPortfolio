import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { EDUCATION, EXPERIENCES, PROFILE_INFO, SKILL_GROUPS } from '../data/siteContent';

type DossierTab = 'experience' | 'skills';

interface ResumePageProps {
  onRecruiterInquiry: () => void;
}

const ENGINEERING_STANDARDS = [
  {
    title: 'Mã nguồn phân lớp, dễ review',
    detail: 'Tách rõ trách nhiệm giữa các lớp, đặt tên nhất quán để thành viên mới đọc và sửa được.',
  },
  {
    title: 'Dữ liệu đúng trước, nhanh sau',
    detail: 'Kiểm tra đầu vào, xử lý tranh chấp dữ liệu, rồi đo và tối ưu truy vấn.',
  },
  {
    title: 'Trao đổi thẳng với BA và khách hàng',
    detail: 'Hỏi rõ nghiệp vụ, nêu đánh đổi kỹ thuật và thống nhất trước khi làm.',
  },
];

export function ResumePage({ onRecruiterInquiry }: ResumePageProps) {
  const [dossierTab, setDossierTab] = useState<DossierTab>('experience');
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyRecruiterEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <>
      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Editorial Portrait & Quick Recruiter Actions */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div
                aria-hidden="true"
                className="hidden lg:flex aspect-square items-center justify-center rounded-xl border border-[#E4E4E7] bg-white font-display text-6xl font-semibold text-[#1D4ED8]"
              >
                KA
              </div>

              <div className="space-y-3">
                <div>
                  <p className="font-display text-xl font-semibold text-[#111113]">
                    {PROFILE_INFO.fullName}
                  </p>
                  <p className="text-sm text-[#52525B] mt-0.5">{PROFILE_INFO.roleTitle}</p>
                </div>

                <p className="text-xs text-[#71717A] leading-relaxed">
                  {PROFILE_INFO.location} · {PROFILE_INFO.workMode}
                </p>

                <p className="font-mono text-xs text-[#52525B]">
                  {PROFILE_INFO.email} · {PROFILE_INFO.phoneDisplay}
                </p>

                <a
                  href={PROFILE_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-mono text-xs text-[#1D4ED8] hover:text-[#1E40AF]"
                >
                  {PROFILE_INFO.githubHandle}
                </a>

                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onRecruiterInquiry}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Mời trao đổi phỏng vấn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyRecruiterEmail}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111113] bg-white border border-[#D4D4D8] rounded-md hover:border-[#111113] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                        <span className="text-[#1D4ED8]">Đã chép email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Chép email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Recruiter Dossier Header + Interactive Experience/Skills Tabs */}
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-medium text-[#1D4ED8]">
                  Hồ sơ năng lực · Dành cho Nhà tuyển dụng & Tech Lead
                </p>
                <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.15] text-[#111113]">
                  .NET Developer: backend, cơ sở dữ liệu và dẫn dắt nhóm
                </h1>
                <p className="text-base text-[#52525B] leading-relaxed max-w-[65ch]">
                  Hơn 4 năm tại FPT Software với kiến trúc backend, ứng dụng web và cơ sở dữ liệu. Đã qua
                  các vai trò .NET Developer, Sublead, Team Leader và hiện là Backend Developer.
                </p>
              </div>

              {/* Segmented Switcher */}
              <div
                role="tablist"
                aria-label="Thông tin hồ sơ kỹ sư"
                className="inline-flex items-center gap-1 p-1 bg-[#F4F4F5] border border-[#E4E4E7] rounded-lg"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={dossierTab === 'experience'}
                  onClick={() => setDossierTab('experience')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    dossierTab === 'experience'
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  Kinh nghiệm làm việc
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={dossierTab === 'skills'}
                  onClick={() => setDossierTab('skills')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    dossierTab === 'skills'
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  Năng lực & Công nghệ
                </button>
              </div>

              {/* Tab Panel 1: Experience Timeline */}
              {dossierTab === 'experience' && (
                <div className="divide-y divide-[#E4E4E7] border-t border-[#E4E4E7]">
                  {EXPERIENCES.map((exp) => (
                    <article key={`${exp.company}-${exp.period}`} className="py-7 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <h2 className="font-display text-lg font-semibold text-[#111113]">
                          {exp.role}
                        </h2>
                        <span className="font-mono text-xs text-[#71717A] tabular-nums shrink-0">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs text-[#52525B]">
                        {exp.company} · {exp.location}
                      </p>
                      <p className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                        {exp.summary}
                      </p>
                      <ul className="space-y-1.5 pt-1 text-sm text-[#111113]">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                            <span className="text-[#1D4ED8] select-none" aria-hidden="true">
                              –
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                  <article className="py-7 space-y-1">
                    <p className="text-xs font-medium text-[#1D4ED8]">Học vấn</p>
                    <h2 className="font-display text-lg font-semibold text-[#111113]">{EDUCATION.school}</h2>
                    <p className="text-sm text-[#52525B]">{EDUCATION.degree} · {EDUCATION.period}</p>
                  </article>
                </div>
              )}

              {/* Tab Panel 2: Technical Skills Matrix */}
              {dossierTab === 'skills' && (
                <div className="divide-y divide-[#E4E4E7] border-t border-[#E4E4E7]">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.category}
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                    >
                      <div className="md:col-span-4">
                        <h2 className="font-display text-sm font-semibold text-[#111113]">
                          {group.category}
                        </h2>
                      </div>
                      <div className="md:col-span-8 space-y-2">
                        <p className="font-mono text-xs sm:text-[13px] text-[#111113] leading-relaxed">
                          {group.items.join(' · ')}
                        </p>
                        <p className="text-sm text-[#52525B] leading-relaxed">{group.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Team Standards Strip */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E4E4E7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111113] mb-8">
            Cách tôi làm việc trong nhóm
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ENGINEERING_STANDARDS.map((item, idx) => (
              <div key={item.title} className="space-y-2.5">
                <p className="font-mono text-xs text-[#71717A] tabular-nums">0{idx + 1}.</p>
                <h3 className="font-display text-base font-semibold text-[#111113]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
