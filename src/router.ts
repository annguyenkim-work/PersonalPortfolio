import { useCallback, useEffect, useState } from 'react';
import { CASE_STUDIES, PROFILE_INFO } from './data/siteContent.ts';

export type AppRoute =
  | { page: 'home' }
  | { page: 'projects' }
  | { page: 'project-detail'; slug: string }
  | { page: 'services' }
  | { page: 'resume' }
  | { page: 'contact' };

export function parsePathToRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (normalized === '/' || normalized === '/trang-chu') {
    return { page: 'home' };
  }
  if (normalized === '/du-an') {
    return { page: 'projects' };
  }
  if (normalized.startsWith('/du-an/')) {
    const slug = normalized.slice('/du-an/'.length);
    const exists = CASE_STUDIES.some((item) => item.id === slug);
    if (exists) {
      return { page: 'project-detail', slug };
    }
    return { page: 'projects' };
  }
  if (normalized === '/dich-vu') {
    return { page: 'services' };
  }
  if (normalized === '/ho-so') {
    return { page: 'resume' };
  }
  if (normalized === '/lien-he') {
    return { page: 'contact' };
  }

  return { page: 'home' };
}

export function getPageSeoMeta(route: AppRoute): { title: string; description: string } {
  const brand = PROFILE_INFO.fullName;

  switch (route.page) {
    case 'projects':
      return {
        title: `Dự án tiêu biểu — ${brand}`,
        description:
          'Các câu chuyện dự án Web App quản trị vận hành, cổng tra cứu B2B và website chuẩn SEO kèm số liệu đo lường thực tế.',
      };
    case 'project-detail': {
      const study = CASE_STUDIES.find((item) => item.id === route.slug);
      if (study) {
        return {
          title: `${study.title} — ${brand}`,
          description: study.subtitle,
        };
      }
      return {
        title: `Dự án tiêu biểu — ${brand}`,
        description: 'Chi tiết câu chuyện thiết kế và lập trình Web App theo yêu cầu.',
      };
    }
    case 'services':
      return {
        title: `Dịch vụ làm Web App theo yêu cầu — ${brand}`,
        description:
          'Thiết kế & lập trình Web App quản trị nội bộ, MVP cho Startup và Website chuẩn SEO. Quy trình minh bạch, báo giá trực tiếp.',
      };
    case 'resume':
      return {
        title: `Hồ sơ năng lực Kỹ sư Phần mềm — ${brand}`,
        description:
          'Kinh nghiệm phát triển React, TypeScript, Next.js, Node.js và tiêu chuẩn kỹ thuật dành cho nhà tuyển dụng & đội ngũ sản phẩm.',
      };
    case 'contact':
      return {
        title: `Liên hệ báo giá & tuyển dụng — ${brand}`,
        description:
          'Kết nối trực tiếp qua Zalo, Facebook, Điện thoại hoặc Gmail để nhận tư vấn và báo giá làm Web App theo yêu cầu.',
      };
    case 'home':
    default:
      return {
        title: `${brand} — Kỹ sư Phần mềm & Phát triển Web App theo yêu cầu`,
        description:
          'Kỹ sư phần mềm Full-Stack chuyên thiết kế & phát triển Web App theo yêu cầu chuẩn SEO, tải nhanh, tối ưu vận hành. Liên hệ trực tiếp qua Zalo, Facebook, SĐT hoặc Gmail.',
      };
  }
}

export function useAppRouter() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const route = parsePathToRoute(pathname);

  // Synchronize page title, meta description, OpenGraph, and canonical URL per sub-page
  useEffect(() => {
    const seo = getPageSeoMeta(route);
    document.title = seo.title;

    const updateMeta = (selector: string, attr: string, value: string, createTag?: () => HTMLElement) => {
      let el = document.querySelector(selector);
      if (!el && createTag) {
        el = createTag();
        document.head.appendChild(el);
      }
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    updateMeta('meta[name="description"]', 'content', seo.description);
    updateMeta('meta[property="og:title"]', 'content', seo.title);
    updateMeta('meta[property="og:description"]', 'content', seo.description);
    updateMeta('meta[name="twitter:title"]', 'content', seo.title);
    updateMeta('meta[name="twitter:description"]', 'content', seo.description);

    const origin = import.meta.env.SITE_URL || window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname.replace(/\/+$/, '') || '/'}`;
    updateMeta('link[rel="canonical"]', 'href', canonicalUrl, () => {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      return link;
    });
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl, () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      return meta;
    });
  }, [route]);

  const navigate = useCallback((to: string) => {
    const target = to || '/';
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
      setPathname(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { pathname, route, navigate };
}
