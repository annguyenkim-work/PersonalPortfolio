import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ResumePage } from './pages/ResumePage';
import { ContactPage } from './pages/ContactPage';
import { useAppRouter } from './router';

export default function App() {
  const { route, navigate } = useAppRouter();
  const [contactPrefill, setContactPrefill] = useState<{
    topic: string;
    note: string;
  }>({ topic: '', note: '' });

  const handleDiscussSimilarProject = (projectTitle: string) => {
    setContactPrefill({
      topic: 'Làm Web App quản trị / theo yêu cầu',
      note: `Tôi quan tâm giải pháp tương tự dự án "${projectTitle}". Mong muốn trao đổi thêm về phạm vi và báo giá dự kiến.`,
    });
    navigate('/lien-he');
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    const mappedTopic = serviceTitle.includes('Landing Page')
      ? 'Thiết kế Landing Page / Website chuẩn SEO'
      : serviceTitle.includes('MVP')
        ? 'Xây dựng MVP cho Startup'
        : 'Làm Web App quản trị / theo yêu cầu';

    setContactPrefill({
      topic: mappedTopic,
      note: `Tôi muốn nhận tư vấn và báo giá cho hạng mục: ${serviceTitle}.`,
    });
    navigate('/lien-he');
  };

  const handleRecruiterInquiry = () => {
    setContactPrefill({
      topic: 'Trao đổi cơ hội tuyển dụng',
      note: 'Chào An, tôi đại diện bộ phận tuyển dụng muốn trao đổi về vị trí Frontend / Full-Stack Engineer.',
    });
    navigate('/lien-he');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111113]">
      <Header route={route} onNavigate={navigate} />

      <main className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}

        {route.page === 'projects' && <ProjectsPage onNavigate={navigate} />}

        {route.page === 'project-detail' && (
          <CaseStudyDetailPage
            slug={route.slug}
            onNavigate={navigate}
            onDiscussProject={handleDiscussSimilarProject}
          />
        )}

        {route.page === 'services' && (
          <ServicesPage
            onNavigate={navigate}
            onSelectServiceForQuote={handleSelectServiceForQuote}
          />
        )}

        {route.page === 'resume' && (
          <ResumePage onRecruiterInquiry={handleRecruiterInquiry} />
        )}

        {route.page === 'contact' && (
          <ContactPage
            prefillTopic={contactPrefill.topic}
            prefillNote={contactPrefill.note}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
