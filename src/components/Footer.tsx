import { PROFILE_INFO } from '../data/siteContent';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const FOOTER_LINKS = [
  { path: '/', label: 'Trang chủ' },
  { path: '/du-an', label: 'Dự án' },
  { path: '/dich-vu', label: 'Dịch vụ' },
  { path: '/ho-so', label: 'Hồ sơ' },
  { path: '/lien-he', label: 'Liên hệ' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#E4E4E7] bg-[#FAFAFA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <a
            href="/"
            onClick={(event) => handleClick(event, '/')}
            className="font-display text-sm font-semibold text-[#111113]"
          >
            {PROFILE_INFO.fullName}
          </a>
          <p className="text-xs text-[#71717A]">
            {PROFILE_INFO.location} · {PROFILE_INFO.email} · {PROFILE_INFO.phoneDisplay}
          </p>
        </div>

        <nav
          aria-label="Điều hướng chân trang"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#52525B]"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={(event) => handleClick(event, link.path)}
              className="hover:text-[#111113] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-[#71717A]">
          © {new Date().getFullYear()} {PROFILE_INFO.fullName}.
        </p>
      </div>
    </footer>
  );
}
