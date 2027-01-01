export interface ContactChannel {
  id: 'zalo' | 'facebook' | 'phone' | 'gmail';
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
  category: 'Quản trị vận hành' | 'Thương mại & Dịch vụ' | 'Sản phẩm Web';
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
  roleTitle: 'Kỹ sư Phần mềm Full-Stack & Tư vấn Web App',
  location: 'TP. Hồ Chí Minh, Việt Nam',
  workMode: 'Nhận dự án toàn quốc · Sẵn sàng trao đổi cơ hội Senior / Full-Time',
  email: 'an.nguyenkim.work@gmail.com',
  phoneDisplay: '0908 426 819',
  phoneRaw: '+84908426819',
  zaloUrl: 'https://zalo.me/0908426819',
  facebookUrl: 'https://www.facebook.com/nguyenkiman.dev',
  facebookHandle: 'fb.com/nguyenkiman.dev',
  heroImage: '/src/assets/images/hero_workspace_studio_1798777842723.jpg',
  portraitImage: '/src/assets/images/portrait_engineer_an_1798777842169.jpg',
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'zalo',
    label: 'Zalo cá nhân',
    handle: PROFILE_INFO.phoneDisplay,
    description: 'Phản hồi nhanh nhất trong giờ hành chính. Phù hợp trao đổi nhanh ý tưởng và gửi hình ảnh tham khảo.',
    href: PROFILE_INFO.zaloUrl,
    actionText: 'Nhắn tin qua Zalo',
    copyValue: '0908426819',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook Messenger',
    handle: PROFILE_INFO.facebookHandle,
    description: 'Kết nối trực tiếp, xem các chia sẻ về thiết kế sản phẩm và đặt lịch trao đổi dự án.',
    href: PROFILE_INFO.facebookUrl,
    actionText: 'Mở trang Facebook',
    copyValue: PROFILE_INFO.facebookUrl,
    external: true,
  },
  {
    id: 'phone',
    label: 'Điện thoại trực tiếp',
    handle: PROFILE_INFO.phoneDisplay,
    description: 'Gọi trao đổi 15–30 phút để làm rõ bài toán vận hành, phạm vi tính năng và ngân sách dự kiến.',
    href: `tel:${PROFILE_INFO.phoneRaw}`,
    actionText: 'Gọi điện ngay',
    copyValue: '0908426819',
    external: false,
  },
  {
    id: 'gmail',
    label: 'Gmail công việc',
    handle: PROFILE_INFO.email,
    description: 'Dành cho yêu cầu báo giá chi tiết, tài liệu mô tả dự án (RFP) hoặc thư mời phỏng vấn từ nhà tuyển dụng.',
    href: `mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent('Trao đổi dự án Web App / Cơ hội hợp tác')}`,
    actionText: 'Gửi email qua Gmail',
    copyValue: PROFILE_INFO.email,
    external: false,
  },
];

export const HERO_METRICS = [
  {
    value: '4+ năm',
    label: 'Phát triển Web App & Kiến trúc Frontend',
  },
  {
    value: '18+ dự án',
    label: 'Bàn giao đúng hạn cho SME & Startup Việt Nam',
  },
  {
    value: '< 1.2 giây',
    label: 'Tốc độ tải trang trung bình đạt chuẩn Core Web Vitals',
  },
  {
    value: '100%',
    label: 'Mã nguồn sạch, bàn giao toàn quyền sở hữu cho khách hàng',
  },
];

export const STORY_CHAPTERS = [
  {
    number: '01',
    title: 'Bắt đầu từ bài toán vận hành, không bắt đầu từ dòng code',
    lead: 'Một ứng dụng web thất bại hiếm khi vì thiếu tính năng — mà thường vì giải sai vấn đề thực tế.',
    body: 'Nhiều doanh nghiệp tìm đến tôi sau khi từng chi hàng chục triệu cho những mẫu web dựng sẵn nặng nề hoặc phần mềm đóng gói thừa 70% chức năng nhưng lại thiếu đúng quy trình họ cần. Trước khi mở trình soạn thảo mã nguồn, tôi dành thời gian ngồi cùng chủ doanh nghiệp hoặc đội ngũ sản phẩm để bóc tách từng thao tác lặp lại mỗi ngày: dữ liệu đi từ đâu, ai là người duyệt, và đâu là điểm nghẽn khiến khách hàng rời bỏ.',
  },
  {
    number: '02',
    title: 'Tối giản giao diện để người dùng thao tác không cần hướng dẫn',
    lead: 'Sự hiện đại không nằm ở hiệu ứng rối mắt, mà ở tốc độ phản hồi và cấu trúc thông tin mạch lạc.',
    body: 'Mỗi màn hình tôi thiết kế chỉ phục vụ một quyết định rõ ràng. Từ phân cấp chữ viết dễ đọc trên cả màn hình văn phòng lẫn điện thoại, đến cấu trúc Semantic HTML và Schema.org giúp Google hiểu chính xác dịch vụ của bạn ngay ngày đầu ra mắt. Khi giao diện bớt nhiễu, nhân sự giảm sai sót khi nhập liệu và khách hàng tin tưởng thương hiệu hơn ngay từ 5 giây truy cập đầu tiên.',
  },
  {
    number: '03',
    title: 'Xây kiến trúc gọn gàng để dễ bảo trì và sẵn sàng mở rộng',
    lead: 'Dù bạn là chủ doanh nghiệp cần sản phẩm chạy ổn định hay trưởng nhóm kỹ thuật đang tìm đồng đội.',
    body: 'Tôi viết mã nguồn TypeScript chặt chẽ, chia nhỏ thành từng mô-đun rõ ràng và tối ưu hiệu năng ngay từ nền tảng. Điều đó mang lại hai lợi ích thực tế: khách hàng làm dịch vụ nhận về một tài sản số minh bạch có thể giao tiếp cho bất kỳ kỹ sư nào về sau; còn các đội ngũ kỹ thuật tuyển dụng có thể yên tâm về kỷ luật viết code, khả năng đọc hiểu hệ thống và tư duy làm sản phẩm trọn vẹn.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'medisched-clinic',
    title: 'MediSched — Điều phối lịch hẹn & hồ sơ phòng khám',
    subtitle: 'Web App quản trị nội bộ thay thế hoàn toàn sổ giấy và file Google Sheets rời rạc cho chuỗi 4 cơ sở nha khoa.',
    category: 'Quản trị vận hành',
    client: 'Hệ thống Nha khoa Minh Tâm (TP.HCM)',
    year: '2026',
    timeline: '6 tuần triển khai',
    role: 'Thiết kế UX/UI & Lập trình Full-Stack',
    image: '/src/assets/images/case_clinic_os_1798777842007.jpg',
    imageAlt: 'Giao diện Web App MediSched quản lý lịch hẹn và hồ sơ bệnh nhân hiển thị trên màn hình máy tính để bàn tối giản',
    headlineMetric: '-42% thời gian check-in tại quầy lễ tân',
    secondaryMetric: '+31% tỷ lệ khách tái khám đúng hẹn sau 6 tháng',
    summary: 'Hợp nhất lịch bác sĩ, lịch sử điều trị và nhắc hẹn tự động trong một giao diện sáng rõ, thao tác dưới 3 cú nhấp chuột.',
    story: {
      problem: 'Trước đây, 4 chi nhánh quản lý lịch khám bằng các bảng tính tách biệt. Lễ tân thường xuyên xếp trùng khung giờ bác sĩ, mất trung bình 6 phút để tìm lại hồ sơ điều trị cũ của khách và bỏ sót hơn 35% lịch tái khám định kỳ.',
      approach: 'Thay vì áp đặt phần mềm bệnh viện cồng kềnh có hàng trăm nút bấm, tôi trực tiếp quan sát quầy lễ tân trong 2 buổi sáng để rút gọn toàn bộ luồng tiếp nhận xuống đúng 3 màn hình cốt lõi: Bảng lịch ngày theo bác sĩ, Hồ sơ tóm tắt 1 trang và Danh sách cần nhắc hẹn.',
      architecture: 'Xây dựng bằng React, TypeScript và Tailwind CSS với bộ lọc trạng thái thời gian thực, tối ưu thao tác bàn phím cho lễ tân và đồng bộ dữ liệu tức thì giữa quầy tiếp đón và phòng điều trị.',
      outcome: 'Thời gian check-in giảm từ 6 phút xuống còn 3.4 phút ngay trong tháng đầu vận hành. Đội ngũ không cần đào tạo phức tạp — nhân viên mới làm quen và sử dụng thành thạo chỉ sau 30 phút.',
    },
    deliverables: ['Nghiên cứu luồng vận hành lễ tân', 'Thiết kế hệ thống giao diện (Design System)', 'Web App quản trị đa chi nhánh', 'Tài liệu bàn giao & hướng dẫn sử dụng'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    testimonial: {
      quote: 'Điều tôi đánh giá cao nhất ở An là sự thẳng thắn khi tư vấn. An khuyên chúng tôi cắt bỏ nhiều tính năng chưa cần thiết để tập trung giải đúng điểm nghẽn lễ tân, nhờ vậy sản phẩm bàn giao sớm hơn dự kiến và nhân viên rất thích dùng.',
      author: 'BS. Trần Minh Quân',
      role: 'Giám đốc chuyên môn',
      company: 'Hệ thống Nha khoa Minh Tâm',
    },
  },
  {
    id: 'logistics-hub-portal',
    title: 'Logistics Hub — Cổng tra cứu vận đơn & đối soát công nợ',
    subtitle: 'Web App B2B giúp doanh nghiệp vận tải và khách hàng doanh nghiệp theo dõi lộ trình lô hàng, tự động đối chiếu hóa đơn.',
    category: 'Sản phẩm Web',
    client: 'Công ty Vận tải Nam Phương',
    year: '2025',
    timeline: '8 tuần triển khai',
    role: 'Frontend Lead & Kiến trúc giao diện dữ liệu',
    image: '/src/assets/images/case_logistics_portal_1798777843558.jpg',
    imageAlt: 'Giao diện bảng theo dõi vận đơn và hóa đơn Logistics Hub hiển thị trên laptop đặt trên bàn bê tông tối giản',
    headlineMetric: 'Tiết kiệm 14 giờ nhập liệu đối soát mỗi tuần',
    secondaryMetric: '99.4% chứng từ đối soát khớp ngay lần đầu',
    summary: 'Thiết kế bảng dữ liệu mật độ cao dễ quét mắt, lọc hàng nghìn vận đơn dưới 100ms và xuất biên bản đối soát trong 1 cú nhấp.',
    story: {
      problem: 'Mỗi cuối tháng, kế toán và điều phối phải tổng hợp thủ công hàng trăm chuyến hàng từ Zalo, email và file Excel của tài xế, dẫn đến trễ hạn xuất hóa đơn và khách hàng liên tục gọi điện hỏi tình trạng lô hàng.',
      approach: 'Tách riêng cổng theo dõi tinh gọn cho khách hàng B2B và bảng điều phối mật độ cao cho nội bộ. Mọi con số về cước phí, mã vận đơn và trạng thái giao nhận đều dùng chữ số thẳng hàng (tabular numerals) giúp kế toán rà soát sai lệch trong tích tắc.',
      architecture: 'Ứng dụng kiến trúc ảo hóa bảng dữ liệu kết hợp tìm kiếm đa điều kiện phía client, tối ưu hiển thị mượt mà trên cả laptop văn phòng lẫn máy tính bảng tại kho bãi.',
      outcome: 'Cắt giảm 65% cuộc gọi hỏi trạng thái đơn hàng tới bộ phận CSKH và rút ngắn chu kỳ chốt công nợ cuối tháng từ 5 ngày xuống còn chưa đầy 1 ngày.',
    },
    deliverables: ['Kiến trúc thông tin & Wireframe', 'Giao diện bảng dữ liệu hiệu năng cao', 'Cổng tra cứu dành cho đối tác B2B', 'Tối ưu tốc độ tải & chuẩn hóa mã nguồn'],
    stack: ['React', 'TypeScript', 'Next.js', 'REST API', 'Tailwind CSS'],
  },
  {
    id: 'studio-nord-web',
    title: 'Studio Nord — Nền tảng giới thiệu kiến trúc chuẩn SEO',
    subtitle: 'Website kể chuyện thương hiệu tối giản cho văn phòng kiến trúc, tập trung trình bày hồ sơ công trình và chuyển đổi lịch tư vấn.',
    category: 'Thương mại & Dịch vụ',
    client: 'Studio Nord Architects',
    year: '2025',
    timeline: '3 tuần triển khai',
    role: 'Tư vấn Product Storytelling, Thiết kế & Technical SEO',
    image: '/src/assets/images/case_architecture_web_1798777842799.jpg',
    imageAlt: 'Website danh mục công trình Studio Nord Architects hiển thị tối giản trên màn hình máy tính trong studio sáng tự nhiên',
    headlineMetric: '+145% lượt liên hệ báo giá tự nhiên sau 90 ngày',
    secondaryMetric: 'Điểm hiệu năng Lighthouse 98/100 trên di động',
    summary: 'Kết hợp nhịp điệu biên tập tạp chí kiến trúc với nền tảng kỹ thuật SEO bài bản, biến website thành kênh tiếp đón khách hàng cao cấp 24/7.',
    story: {
      problem: 'Website cũ sử dụng giao diện WordPress nặng nề, tải ảnh công trình mất hơn 7 giây trên 4G khiến khách hàng rời trang trước khi xem hết dự án, đồng thời hoàn toàn không xuất hiện trên kết quả tìm kiếm Google.',
      approach: 'Xây lại toàn bộ hành trình đọc theo cấu trúc Product Storytelling: đặt ảnh không gian kiến trúc làm trung tâm, tối giản chữ viết sắc sảo và dẫn dắt người xem từ cảm hứng thiết kế sang đặt lịch trao đổi trực tiếp qua Zalo/Email.',
      architecture: 'Cấu trúc Semantic HTML5 chuẩn chỉnh, tối ưu kích thước ảnh theo từng thiết bị, tích hợp đầy đủ thẻ OpenGraph, Twitter Card và Schema.org Structured Data để hiển thị nổi bật trên Google Search.',
      outcome: 'Đạt Top 3 Google với 12 từ khóa ngành thiết kế nhà phố và biệt thự tối giản trong vòng 3 tháng, tăng gấp đôi lượng khách hàng chủ động nhắn tin hỏi báo giá.',
    },
    deliverables: ['Chiến lược nội dung Product Storytelling', 'Thiết kế giao diện Responsive tối giản', 'Tối ưu Technical SEO & Schema.org', 'Triển khai tên miền & hướng dẫn cập nhật'],
    stack: ['React', 'Vite', 'TypeScript', 'Technical SEO', 'Schema.org'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Landing Page & Website Thương hiệu chuẩn SEO',
    audience: 'Doanh nghiệp dịch vụ · Chuyên gia · Studio sáng tạo',
    description: 'Xây dựng trang giới thiệu theo hướng kể chuyện sản phẩm (Product Storytelling), tối ưu tốc độ tải dưới 1.5 giây, chuẩn cấu trúc tìm kiếm Google và tập trung chuyển đổi khách hàng liên hệ trực tiếp qua Zalo, Facebook hoặc Hotline.',
    outcomes: [
      'Cấu trúc nội dung thuyết phục, không dùng mẫu dựng sẵn đại trà',
      'Đầy đủ nền tảng Technical SEO, OpenGraph và Schema.org',
      'Hiển thị sắc nét trên mọi màn hình từ di động đến máy tính 4K',
    ],
    typicalTimeline: '1 – 3 tuần',
  },
  {
    number: '02',
    title: 'Web App Quản trị Nội bộ may đo theo quy trình',
    audience: 'SME · Phòng khám · Logistics · Chuỗi dịch vụ',
    description: 'Chuyển hóa quy trình đang vận hành rời rạc trên Excel, Zalo thành ứng dụng web tập trung: quản lý lịch hẹn, hồ sơ khách hàng (CRM), báo giá, đối soát công nợ và phân quyền nhân sự đúng thực tế doanh nghiệp.',
    outcomes: [
      'Thiết kế vừa khít quy trình hiện có, nhân sự không phải học lại từ đầu',
      'Không phát sinh phí bản quyền hàng tháng theo từng tài khoản nhân viên',
      'Bàn giao 100% mã nguồn và tài liệu vận hành minh bạch',
    ],
    typicalTimeline: '4 – 8 tuần',
  },
  {
    number: '03',
    title: 'Xây dựng MVP cho Startup & Sản phẩm Số',
    audience: 'Founder · Nhóm sản phẩm cần ra mắt nhanh',
    description: 'Đồng hành từ bản phác thảo ý tưởng đến phiên bản Web App chạy thực tế để kiểm chứng thị trường, đón những khách hàng đầu tiên hoặc trình bày với nhà đầu tư mà không đốt ngân sách vào những tính năng thừa.',
    outcomes: [
      'Tư vấn rút gọn phạm vi MVP thông minh để tối ưu chi phí ban đầu',
      'Kiến trúc TypeScript sạch sẽ, dễ dàng bàn giao cho team nội bộ mở rộng',
      'Báo cáo tiến độ và bản chạy thử (live demo) định kỳ mỗi tuần',
    ],
    typicalTimeline: '3 – 6 tuần',
  },
  {
    number: '04',
    title: 'Tối ưu Hiệu năng & Tái cấu trúc Giao diện (Frontend)',
    audience: 'Sản phẩm đang chạy chậm · Website cần làm mới trải nghiệm',
    description: 'Kiểm tra toàn diện tốc độ tải trang, điểm Core Web Vitals, khả năng hiển thị trên di động và chất lượng mã nguồn React/Next.js để nâng cấp giao diện hiện đại hơn mà không làm gián đoạn hoạt động kinh doanh.',
    outcomes: [
      'Chẩn đoán chính xác điểm nghẽn hiệu năng và rào cản chuyển đổi',
      'Chuẩn hóa bộ thành phần giao diện (UI Components) đồng bộ',
      'Cải thiện rõ rệt tốc độ phản hồi và thứ hạng tìm kiếm tự nhiên',
    ],
    typicalTimeline: '1 – 4 tuần',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'Bước 01',
    title: 'Trao đổi bài toán miễn phí',
    detail: 'Nhắn Zalo, gọi điện hoặc gửi Gmail mô tả sơ bộ nhu cầu. Tôi sẽ trao đổi 20–30 phút để làm rõ mục tiêu kinh doanh và đối tượng người dùng.',
  },
  {
    step: 'Bước 02',
    title: 'Đề xuất giải pháp & Báo giá trọn gói',
    detail: 'Bạn nhận tài liệu phân tích phạm vi tính năng, lộ trình thời gian và báo giá cố định rõ ràng từng hạng mục — không giỏ hàng, không chi phí ẩn.',
  },
  {
    step: 'Bước 03',
    title: 'Thiết kế & Lập trình cuốn chiếu',
    detail: 'Triển khai từng phần và gửi đường dẫn xem trực tiếp (demo) hàng tuần để bạn kiểm tra, góp ý ngay trên sản phẩm thật thay vì chờ đến ngày cuối.',
  },
  {
    step: 'Bước 04',
    title: 'Bàn giao toàn quyền & Đồng hành',
    detail: 'Kiểm thử kỹ lưỡng, tối ưu SEO, bàn giao 100% mã nguồn sạch, hướng dẫn vận hành chi tiết và bảo hành kỹ thuật sau khi lên sóng.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2024 – Hiện tại',
    role: 'Senior Frontend & Product Engineer (Independent Consultant)',
    company: 'Tư vấn & Phát triển Web App Độc lập',
    location: 'TP. Hồ Chí Minh',
    summary: 'Trực tiếp làm việc cùng chủ doanh nghiệp SME và các Founder để thiết kế, kiến trúc và bàn giao trọn gói các Web App quản trị và Website chuẩn SEO.',
    highlights: [
      'Hoàn thiện và bàn giao 10+ sản phẩm Web App & Landing Page với tỷ lệ khách hàng cũ quay lại mở rộng giai đoạn 2 đạt 70%.',
      'Xây dựng bộ tiêu chuẩn Technical SEO & Core Web Vitals giúp 100% dự án bàn giao đạt điểm Performance từ 92–99 trên Lighthouse.',
      'Chủ động đảm nhiệm trọn vòng đời sản phẩm: phỏng vấn người dùng, vẽ wireframe, lập trình TypeScript/React và triển khai production.',
    ],
  },
  {
    period: '2022 – 2024',
    role: 'Full-Stack Software Engineer (Frontend-Focused)',
    company: 'VerveTech Digital Solutions',
    location: 'TP. Hồ Chí Minh',
    summary: 'Phát triển nền tảng SaaS quản lý vận hành cho khách hàng ngành y tế và logistics với hơn 15.000 người dùng doanh nghiệp hàng tháng.',
    highlights: [
      'Dẫn dắt tái cấu trúc Design System với React + TypeScript, giảm 38% thời gian phát triển tính năng mới cho đội ngũ 6 kỹ sư Frontend.',
      'Tối ưu hóa render các bảng dữ liệu lớn và tách bundle mã nguồn, rút ngắn thời gian tương tác đầu tiên (INP) từ 420ms xuống 95ms.',
      'Phối hợp trực tiếp với Product Manager và Designer để chuẩn hóa luồng trải nghiệm người dùng dựa trên dữ liệu sử dụng thực tế.',
    ],
  },
  {
    period: '2021 – 2022',
    role: 'Frontend Engineer',
    company: 'Kite Studio Web Engineering',
    location: 'TP. Hồ Chí Minh',
    summary: 'Xây dựng website thương hiệu, cổng giới thiệu sản phẩm và ứng dụng web tương tác cho các doanh nghiệp dịch vụ và kiến trúc.',
    highlights: [
      'Phát triển hơn 8 website chuẩn SEO sử dụng Next.js và Tailwind CSS, chú trọng độ chuẩn xác từng chi tiết kiểu chữ và bố cục.',
      'Thiết lập quy trình kiểm tra khả năng tiếp cận (WCAG AA) và kiểm thử hiển thị đa thiết bị trước mỗi đợt phát hành.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & Giao diện sản phẩm',
    items: ['React 19', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML5 Semantic', 'WCAG Accessibility'],
    note: 'Thế mạnh cốt lõi: chuyển hóa thiết kế tối giản thành giao diện phản hồi nhanh, sạch cấu trúc và không lỗi vặt.',
  },
  {
    category: 'Backend, Dữ liệu & Tích hợp',
    items: ['Node.js', 'Express', 'RESTful API', 'PostgreSQL', 'Firebase / Firestore', 'Authentication & RBAC'],
    note: 'Đủ năng lực xây dựng trọn vẹn Web App từ cơ sở dữ liệu đến giao diện hoặc phối hợp mượt mà với đội Backend chuyên sâu.',
  },
  {
    category: 'Hiệu năng, SEO & Vận hành',
    items: ['Technical SEO', 'Core Web Vitals', 'Schema.org JSON-LD', 'Git / CI-CD', 'Docker cơ bản', 'Vercel / Cloud Run'],
    note: 'Đảm bảo sản phẩm không chỉ đẹp trong mắt người thiết kế mà còn chạy nhanh và thân thiện với công cụ tìm kiếm.',
  },
  {
    category: 'Tư duy Sản phẩm & Hợp tác',
    items: ['Product Storytelling', 'Phân tích nghiệp vụ', 'Wireframing', 'Code Review', 'Tài liệu hóa hệ thống'],
    note: 'Giao tiếp rõ ràng bằng ngôn ngữ kinh doanh với khách hàng và bằng ngôn ngữ kỹ thuật chuẩn xác với đội ngũ phát triển.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Tại sao website dịch vụ không có bảng giá cố định hay giỏ hàng đặt mua trực tiếp?',
    answer: 'Mỗi doanh nghiệp có bài toán vận hành, quy mô dữ liệu và mục tiêu chuyển đổi khác nhau. Thay vì niêm yết những gói giá chung chung dễ phát sinh chi phí ẩn về sau, tôi trao đổi trực tiếp 20–30 phút qua Zalo, điện thoại hoặc Gmail để hiểu đúng nhu cầu rồi gửi báo giá trọn gói minh bạch theo từng hạng mục.',
  },
  {
    question: 'Website / Web App bàn giao có đảm bảo chuẩn SEO và chạy nhanh trên điện thoại không?',
    answer: 'Đây là tiêu chuẩn bắt buộc trong mọi dự án của tôi. Mã nguồn được xây dựng bằng Semantic HTML, tối ưu hình ảnh và tốc độ tải theo bộ chỉ số Core Web Vitals, cài đặt sẵn thẻ tiêu đề, mô tả OpenGraph khi chia sẻ lên Facebook/Zalo và dữ liệu có cấu trúc Schema.org JSON-LD.',
  },
  {
    question: 'Sau khi hoàn thành dự án, tôi có toàn quyền sở hữu mã nguồn không?',
    answer: 'Có, 100%. Khi nghiệm thu dự án, tôi bàn giao toàn bộ mã nguồn sạch (kèm kho lưu trữ Git nếu bạn cần), tài khoản hạ tầng đứng tên doanh nghiệp của bạn và tài liệu hướng dẫn vận hành để đội ngũ của bạn hoàn toàn chủ động về sau.',
  },
  {
    question: 'Nhà tuyển dụng có thể liên hệ trao đổi về cơ hội làm việc toàn thời gian (Full-time) không?',
    answer: 'Rất sẵn lòng. Bên cạnh việc tư vấn và phát triển Web App theo dự án cho doanh nghiệp, tôi luôn cởi mở trao đổi với các đội ngũ sản phẩm đang tìm kiếm kỹ sư Frontend / Full-Stack có tư duy sản phẩm rõ ràng. Anh/chị có thể gửi mô tả vị trí qua Gmail hoặc nhắn trực tiếp qua Zalo/SĐT.',
  },
];
