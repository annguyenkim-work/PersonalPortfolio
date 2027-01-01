import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/siteContent';
import type { AppRoute } from '../router';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS: Array<{ path: string; label: string; matchPages: AppRoute['page'][] }> = [
  { path: '/', label: 'Trang chủ', matchPages: ['home'] },
  { path: '/du-an', label: 'Dự án', matchPages: ['projects', 'project-detail'] },
  { path: '/dich-vu', label: 'Dịch vụ', matchPages: ['services'] },
  { path: '/ho-so', label: 'Hồ sơ', matchPages: ['resume'] },
];

export function Header({ route, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean text wordmark */}
        <a
          href="/"
          onClick={(event) => handleLinkClick(event, '/')}
          className="font-display text-lg font-semibold tracking-tight text-[#111113] whitespace-nowrap shrink-0"
        >
          {PROFILE_INFO.fullName}
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.matchPages.includes(route.page);
            return (
              <a
                key={item.path}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => handleLinkClick(event, item.path)}
                className={`py-1 transition-colors duration-150 whitespace-nowrap shrink-0 border-b ${
                  isActive
                    ? 'text-[#111113] border-[#111113]'
                    : 'text-[#52525B] border-transparent hover:text-[#111113] hover:border-[#A1A1AA]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/lien-he"
            aria-current={route.page === 'contact' ? 'page' : undefined}
            onClick={(event) => handleLinkClick(event, '/lien-he')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
              route.page === 'contact'
                ? 'text-white bg-[#111113] hover:bg-[#27272A]'
                : 'text-white bg-[#1D4ED8] hover:bg-[#1E40AF]'
            }`}
          >
            Nhận báo giá
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#111113] hover:bg-[#F4F4F5] transition-colors duration-150"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E4E7] bg-white px-5 py-4">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.matchPages.includes(route.page);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleLinkClick(event, item.path)}
                  className={`py-3 text-base font-medium border-b border-[#F4F4F5] last:border-b-0 ${
                    isActive ? 'text-[#1D4ED8]' : 'text-[#111113]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/lien-he"
              onClick={(event) => handleLinkClick(event, '/lien-he')}
              className="mt-3 inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors duration-150"
            >
              Nhận báo giá dự án
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
