export interface ContactChannel {
  id: 'zalo' | 'phone' | 'gmail';
  label: string;
  handle: string;
  description: string;
  href: string;
  actionText: string;
  copyValue: string;
  external: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: 'Quản trị vận hành' | 'Thương mại điện tử' | 'Website doanh nghiệp';
  client: string;
  year: string;
  timeline: string;
  role: string;
  image: string;
  imageAlt: string;
  headlineMetric: string;
  secondaryMetric: string;
  summary: string;
  story: {
    problem: string;
    approach: string;
    architecture: string;
    outcome: string;
  };
  deliverables: string[];
  stack: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
}

export interface ServiceItem {
  number: string;
  title: string;
  audience: string;
  description: string;
  outcomes: string[];
  typicalTimeline: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
  note: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Cấu hình thông tin liên hệ cá nhân — chỉnh sửa tại một nơi duy nhất để cập nhật toàn trang.
 */
export const PROFILE_INFO = {
  fullName: 'Nguyễn Kim An',
  roleTitle: '.NET Software Developer',
  location: 'Đà Nẵng, Việt Nam',
  workMode: 'Trao đổi về công việc và dự án web',
  email: 'an.nguyenkim.work@gmail.com',
  phoneDisplay: '0369 487 248',
  phoneRaw: '+84369487248',
  zaloUrl: 'https://zalo.me/0369487248',
  githubUrl: 'https://github.com/annguyenkim-work',
  githubHandle: 'github.com/annguyenkim-work',
  heroImage: '/images/project-pancras.webp',
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'zalo',
    label: 'Zalo',
    handle: PROFILE_INFO.phoneDisplay,
    description: 'Phù hợp để trao đổi nhanh ý tưởng và gửi hình ảnh tham khảo.',
    href: PROFILE_INFO.zaloUrl,
    actionText: 'Nhắn tin qua Zalo',
    copyValue: '0369487248',
    external: true,
  },
  {
    id: 'phone',
    label: 'Điện thoại',
    handle: PROFILE_INFO.phoneDisplay,
    description: 'Gọi để trao đổi trực tiếp về bài toán, phạm vi tính năng hoặc vị trí công việc.',
    href: `tel:${PROFILE_INFO.phoneRaw}`,
    actionText: 'Gọi điện',
    copyValue: '0369487248',
    external: false,
  },
  {
    id: 'gmail',
    label: 'Email công việc',
    handle: PROFILE_INFO.email,
    description: 'Dành cho mô tả dự án, yêu cầu báo giá hoặc thư mời phỏng vấn.',
    href: `mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent('Trao đổi công việc / dự án web')}`,
    actionText: 'Gửi email',
    copyValue: PROFILE_INFO.email,
    external: false,
  },
];

export const HERO_METRICS = [
  { value: '4+ năm', label: 'Phát triển phần mềm tại FPT Software' },
  { value: '9–13', label: 'Thành viên trong các nhóm dự án từng dẫn dắt' },
  { value: '100%', label: 'Milestone đúng hạn khi làm Team Leader' },
  { value: '500', label: 'Người dùng đồng thời trong stress test API đặt lịch' },
];

export const STORY_CHAPTERS = [
  {
    number: '01',
    title: 'Bắt đầu từ nghiệp vụ, không bắt đầu từ dòng code',
    lead: 'Phần mềm khó dùng thường vì giải sai vấn đề, không phải vì thiếu tính năng.',
    body: 'Trước khi viết code, tôi làm rõ dữ liệu đi từ đâu, ai thao tác, ai duyệt và điểm nào dễ sai. Yêu cầu, mockup và luồng dữ liệu được chốt rồi mới thiết kế cơ sở dữ liệu và kiến trúc.',
  },
  {
    number: '02',
    title: 'Giao diện rõ ràng cho người dùng hằng ngày',
    lead: 'Mỗi màn hình nên phục vụ một việc cụ thể.',
    body: 'Với phần mềm nội bộ, người dùng lặp lại cùng thao tác nhiều lần mỗi ngày. Tôi ưu tiên bảng dữ liệu dễ quét mắt, phân quyền theo vai trò và thông báo lỗi nói rõ cần làm gì.',
  },
  {
    number: '03',
    title: 'Kiến trúc phân lớp để dễ bảo trì',
    lead: 'Mã nguồn phải đọc được và sửa được về lâu dài.',
    body: 'Với ASP.NET Core, tôi tách các lớp Domain, Application, Infrastructure và Web, kiểm tra dữ liệu đầu vào bằng FluentValidation và viết kiểm thử tự động cho các luật nghiệp vụ quan trọng.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'pancras-erp',
    title: 'PancrasERP — ERP cho doanh nghiệp thiết bị vệ sinh & nội thất',
    subtitle: 'Phần mềm quản trị tiếng Việt: mua hàng container, giá vốn, kho, bán hàng, công nợ và bảo hành.',
    category: 'Quản trị vận hành',
    client: 'Thương mại thiết bị vệ sinh & nội thất',
    year: '2026',
    timeline: 'Đang phát triển',
    role: 'Phát triển Full-Stack',
    image: '/images/project-pancras.webp',
    imageAlt: 'Bản thiết kế giao diện bảng tổng quan điều hành của PancrasERP với dữ liệu minh họa',
    headlineMetric: '8 vai trò người dùng, phân quyền theo phạm vi dữ liệu',
    secondaryMetric: 'Từ mua hàng nhập khẩu đến bảo hành điện tử',
    summary: 'Một hệ thống cho mua hàng, kho và điều chuyển, báo giá, bán hàng, khuyến mãi, công nợ phải thu và bảo hành.',
    story: {
      problem: 'Doanh nghiệp thương mại có nhập khẩu container cần theo dõi thống nhất giá vốn, tồn kho ở nhiều kho và showroom, đơn bán lẻ, đại lý, dự án, cùng công nợ và bảo hành.',
      approach: 'Viết tài liệu luật nghiệp vụ và quy tắc giao diện cho từng module, coi đó là nguồn sự thật duy nhất, rồi triển khai lần lượt theo nhóm chức năng.',
      architecture: 'ASP.NET Core Razor Pages trên .NET 10, Entity Framework Core 10 và PostgreSQL, tách lớp Domain, Application, Infrastructure, Web. Có đăng nhập hai lớp (2FA), nhật ký hệ thống và kiểm thử bằng xUnit.',
      outcome: 'Dự án đang phát triển. Các module nhân sự và phân quyền, danh mục và giá, nhà cung cấp, mua hàng, kho, bán hàng, báo giá, combo, khuyến mãi, công nợ phải thu và bảo hành đã được xây dựng. Kế toán sổ sách và hóa đơn điện tử chưa nằm trong phạm vi.',
    },
    deliverables: ['Tài liệu nghiệp vụ và quy tắc UI/UX', 'Web quản trị nhiều vai trò', 'Nhập dữ liệu khởi tạo từ Excel', 'Kiểm thử tự động'],
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'harian-web',
    title: 'Harian — Website bán hàng và đặt lịch dịch vụ',
    subtitle: 'Website giới thiệu, bán sản phẩm, đặt lịch dịch vụ kèm trang quản trị.',
    category: 'Thương mại điện tử',
    client: 'Harian',
    year: '2026',
    timeline: 'Đang phát triển',
    role: 'Phát triển Full-Stack',
    image: '/images/project-harian.webp',
    imageAlt: 'Bản thiết kế trang chủ website Harian',
    headlineMetric: 'Bán hàng, đặt lịch và quản trị trong một hệ thống',
    secondaryMetric: 'Đa ngôn ngữ, sitemap động',
    summary: 'Giỏ hàng và đặt hàng, đặt lịch dịch vụ, đại lý, tra cứu đơn, tin tức, tuyển dụng và trang quản trị.',
    story: {
      problem: 'Doanh nghiệp cần một website vừa giới thiệu vừa bán hàng, nhận đặt lịch, quản lý đại lý và để nhân viên tự cập nhật nội dung.',
      approach: 'Chia thành khu vực công khai và khu vực quản trị với quyền theo vai trò; mỗi module có đặc tả riêng và được làm theo sprint.',
      architecture: 'ASP.NET Core 10 MVC với Razor, CSS và JavaScript thuần, EF Core 10 và PostgreSQL. Thông báo thời gian thực trong trang quản trị bằng SignalR; có kiểm thử đơn vị, web, PostgreSQL và end-to-end.',
      outcome: 'Dự án đang phát triển. Luồng thanh toán VNPay đã được viết nhưng đang tắt và chưa thử với VNPay thật.',
    },
    deliverables: ['Website công khai', 'Trang quản trị bán hàng, kho và nội dung', 'Quản lý SEO, sitemap và robots', 'Bộ kiểm thử tự động'],
    stack: ['C#', 'ASP.NET Core MVC', 'EF Core', 'PostgreSQL', 'JavaScript'],
  },
  {
    id: 'gensen-global',
    title: 'Gensen Global — Website giới thiệu doanh nghiệp',
    subtitle: 'Website giới thiệu sản phẩm, dự án, công nghệ, chứng nhận và nhận yêu cầu liên hệ.',
    category: 'Website doanh nghiệp',
    client: 'Gensen Global',
    year: '2026',
    timeline: 'Đang phát triển',
    role: 'Phát triển Web',
    image: '/images/project-gensen.webp',
    imageAlt: 'Bản thiết kế trang chủ website Gensen Global',
    headlineMetric: 'Nội dung quản lý bằng Sanity CMS',
    secondaryMetric: 'CI kiểm tra kiểu, lint, định dạng và build',
    summary: 'Trang sản phẩm, dự án, bài viết, chứng nhận và form liên hệ có giới hạn tần suất gửi.',
    story: {
      problem: 'Doanh nghiệp cần trình bày sản phẩm, công trình và chứng nhận, đồng thời tự cập nhật nội dung mà không phải sửa code.',
      approach: 'Làm bản thiết kế giao diện trước, sau đó dựng website chính thức theo bộ quy tắc code và kiểm tra tự động.',
      architecture: 'Next.js 15, React 19, TypeScript, Tailwind CSS 4 và Sanity CMS. Mỗi trang có metadata riêng, kèm sitemap và robots.',
      outcome: 'Dự án đang phát triển.',
    },
    deliverables: ['Bản thiết kế giao diện', 'Website Next.js', 'Mô hình nội dung trên Sanity', 'Pipeline kiểm tra tự động'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Sanity'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Website doanh nghiệp & giới thiệu sản phẩm',
    audience: 'Doanh nghiệp dịch vụ · Nhà phân phối',
    description: 'Website giới thiệu doanh nghiệp, sản phẩm và dự án, có trang quản lý nội dung để bạn tự cập nhật.',
    outcomes: ['Giao diện hiển thị tốt trên điện thoại và máy tính', 'Thẻ SEO, OpenGraph và sitemap', 'Form liên hệ và các kênh liên lạc trực tiếp'],
    typicalTimeline: 'Theo phạm vi dự án',
  },
  {
    number: '02',
    title: 'Web quản trị nội bộ theo quy trình',
    audience: 'Doanh nghiệp thương mại · Kho · Showroom',
    description: 'Đưa quy trình đang làm rời rạc trên bảng tính và tin nhắn vào một web app: kho, bán hàng, công nợ, phân quyền.',
    outcomes: ['Phân quyền theo vai trò', 'Nhật ký thao tác', 'Luật nghiệp vụ được ghi thành tài liệu'],
    typicalTimeline: 'Theo phạm vi dự án',
  },
  {
    number: '03',
    title: 'Website bán hàng & đặt lịch dịch vụ',
    audience: 'Cửa hàng · Đơn vị dịch vụ',
    description: 'Danh mục sản phẩm, giỏ hàng, đặt hàng hoặc đặt lịch, kèm trang quản trị đơn và tồn kho.',
    outcomes: ['Khách tra cứu được đơn hàng', 'Quản trị sản phẩm và nội dung', 'Thanh toán trực tuyến được xem xét theo từng dự án'],
    typicalTimeline: 'Theo phạm vi dự án',
  },
  {
    number: '04',
    title: 'Backend API & tối ưu cơ sở dữ liệu',
    audience: 'Đội sản phẩm · Hệ thống đang chạy',
    description: 'Thiết kế RESTful API bằng ASP.NET Core, tích hợp dịch vụ bên thứ ba, tối ưu truy vấn và Stored Procedure.',
    outcomes: ['API có kiểm tra dữ liệu đầu vào', 'Xử lý lỗi đặt trùng và tải đồng thời', 'Rà soát truy vấn chậm'],
    typicalTimeline: 'Theo phạm vi dự án',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  { step: 'Bước 01', title: 'Trao đổi bài toán', detail: 'Nhắn Zalo, gọi điện hoặc gửi email mô tả nhu cầu để làm rõ mục tiêu và người dùng.' },
  { step: 'Bước 02', title: 'Chốt phạm vi & báo giá', detail: 'Thống nhất danh sách tính năng, thứ tự ưu tiên, thời gian và chi phí.' },
  { step: 'Bước 03', title: 'Thiết kế & lập trình theo phần', detail: 'Làm từng nhóm chức năng và gửi bản chạy thử để bạn góp ý sớm.' },
  { step: 'Bước 04', title: 'Kiểm thử & bàn giao', detail: 'Kiểm thử, triển khai và hướng dẫn sử dụng.' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '01/2025 – Hiện tại',
    role: 'Backend Developer',
    company: 'FPT Software',
    location: 'Đà Nẵng',
    summary: 'Phát triển RESTful API cho nền tảng thi trực tuyến.',
    highlights: [
      'Xây kiến trúc backend đặt lịch thi và tối ưu truy vấn để xử lý lỗi đặt trùng: giảm 40% thời gian phản hồi, vượt qua stress test 500 người dùng đồng thời.',
      'Tích hợp hệ thống nội bộ với dịch vụ bên thứ ba cho đăng ký, xác thực và chấm điểm tự động.',
      'Phối hợp với Frontend, QA và BA để phân tích yêu cầu và đề xuất giải pháp kỹ thuật.',
    ],
  },
  {
    period: '08/2023 – 01/2025',
    role: 'Team Leader',
    company: 'FPT Software',
    location: 'Đà Nẵng',
    summary: 'Dẫn dắt nhóm dự án 9–13 thành viên và làm việc trực tiếp với khách hàng, BA.',
    highlights: [
      'Đạt 100% milestone bàn giao đúng hạn.',
      'Thiết kế cơ sở dữ liệu, luồng dữ liệu và giải pháp kiến trúc từ yêu cầu và mockup.',
      'Quản lý mã nguồn bằng Git/SVN, triển khai production và xử lý sự cố khẩn cấp tại chỗ.',
      'Kèm cặp 3 fresher đạt chuẩn và tham gia dự án thực tế.',
    ],
  },
  {
    period: '10/2021 – 08/2023',
    role: 'Sublead & .NET Developer',
    company: 'FPT Software',
    location: 'Đà Nẵng',
    summary: 'Phát triển ứng dụng web doanh nghiệp bằng ASP.NET Web Forms, HTML, CSS và JavaScript.',
    highlights: [
      'Tham gia hệ thống ma trận cấu hình phần cứng cho một khách hàng công nghệ, phục vụ hơn 400 người dùng nội bộ.',
      'Cải tiến, tái cấu trúc và tối ưu hiệu năng bằng Stored Procedure trên SQL Server.',
    ],
  },
];

export const EDUCATION = {
  school: 'Đại học Sư phạm Kỹ thuật Đà Nẵng',
  period: '08/2018 – 07/2023',
  degree: 'Cử nhân Công nghệ · GPA 3.41 / 4.0',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend',
    items: ['C#', 'ASP.NET Core', 'ASP.NET Web Forms', 'REST API', 'EF Core', 'Dapper', 'MediatR', 'FluentValidation', 'LINQ', 'Clean Architecture'],
    note: 'Thế mạnh chính.',
  },
  {
    category: 'Cơ sở dữ liệu',
    items: ['SQL Server', 'PostgreSQL', 'Stored Procedures'],
    note: 'Thiết kế schema và tối ưu truy vấn.',
  },
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'Razor', 'Tailwind CSS'],
    note: 'Các dự án cá nhân còn dùng Next.js, React và TypeScript.',
  },
  {
    category: 'Công cụ & cộng tác',
    items: ['Git', 'SVN', 'Agile/Scrum', 'Visual Studio', 'Dẫn dắt nhóm', 'Đào tạo', 'Tiếng Anh công việc'],
    note: 'Làm việc trực tiếp với khách hàng và BA.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Chi phí làm một website hoặc web app được tính thế nào?',
    answer: 'Tùy phạm vi tính năng, độ phức tạp và thời gian. Sau khi trao đổi bài toán, tôi gửi phạm vi và báo giá để bạn xem trước.',
  },
  {
    question: 'Nhà tuyển dụng liên hệ bằng cách nào?',
    answer: 'Anh/chị có thể gửi mô tả vị trí qua email, hoặc nhắn Zalo, gọi điện theo số trên trang Liên hệ.',
  },
];
