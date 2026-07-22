import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { FeaturesSection } from './components/FeaturesSection';
import { CurriculumSection } from './components/CurriculumSection';
import { PaymentGuideSection } from './components/PaymentGuideSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TestimonialsFAQ } from './components/TestimonialsFAQ';
import { ContactSection } from './components/ContactSection';
import { CourseCatalog } from './components/CourseCatalog';
import { CourseDetail } from './components/CourseDetail';
import { VideoPlayerLMS } from './components/VideoPlayerLMS';
import { MemberDashboard } from './components/MemberDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { CheckoutModal } from './components/CheckoutModal';
import { ShoppingCart, Zap, MessageSquare, Search, BookOpen, PlayCircle, X } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab, courses, openCheckout, searchQuery, setSearchQuery, startCourseLMS, navigateToCourse } = useApp();

  const mainCourse = courses[0];

  // Filter lessons/chapters matching search query
  const matchingLessons = searchQuery.trim()
    ? courses.flatMap(c =>
        c.modules.flatMap(m =>
          m.chapters
            .filter(
              ch =>
                ch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                ch.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                m.title.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map(ch => ({ chapter: ch, module: m, course: c }))
        )
      )
    : [];

  const isLandingPage = [
    'home',
    'about',
    'advantages',
    'curriculum',
    'testimonials',
    'faq',
    'payment',
    'contact',
  ].includes(activeTab);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <main className="flex-1">
        {/* Search Results Overlay / Section */}
        {searchQuery.trim() && (
          <div className="bg-slate-900 border-b border-blue-500/30 p-6 max-w-7xl mx-auto my-6 rounded-3xl shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                <Search className="w-5 h-5" />
                <span>Résultats de recherche pour "{searchQuery}" ({matchingLessons.length})</span>
              </div>
              <button
                onClick={() => setSearchQuery('')}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {matchingLessons.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {matchingLessons.map(({ chapter, module, course }) => (
                  <div
                    key={chapter.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                        {module.title}
                      </span>
                      <h4 className="text-sm font-bold text-white">{chapter.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2">{chapter.description}</p>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-900">
                      <span className="text-slate-500 font-mono">{chapter.duration}</span>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          navigateToCourse(course.id);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>Accéder</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 py-4">Aucune leçon ne correspond à votre recherche.</p>
            )}
          </div>
        )}

        {isLandingPage && (
          <>
            <HeroSection />
            <ShowcaseSection />
            <AboutSection />
            <FeaturesSection />
            <CurriculumSection />
            <PaymentGuideSection />
            <HowItWorksSection />
            <TestimonialsFAQ />
            <ContactSection />
          </>
        )}

        {activeTab === 'catalog' && <CourseCatalog />}
        {activeTab === 'course-detail' && <CourseDetail />}
        {activeTab === 'lms-player' && <VideoPlayerLMS />}
        {activeTab === 'member-dashboard' && <MemberDashboard />}
        {activeTab === 'admin-panel' && <AdminDashboard />}
      </main>

      {activeTab !== 'lms-player' && <Footer />}

      <CheckoutModal />

      {/* Persistent Mobile Floating Bar for instant conversion */}
      {mainCourse && activeTab !== 'lms-player' && activeTab !== 'admin-panel' && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-blue-500/30 p-3 sm:hidden shadow-2xl flex items-center gap-2">
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-black text-amber-400 block uppercase tracking-wider">
              Offre Spéciale Sénégal
            </span>
            <div className="text-sm font-black text-emerald-400">
              25 000 FCFA <span className="text-[10px] text-slate-500 line-through font-normal">50 000 FCFA</span>
            </div>
          </div>

          <button
            onClick={() => openCheckout(mainCourse)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-amber-500 text-white font-black text-xs flex items-center gap-1.5 shadow-lg cursor-pointer shrink-0"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Acheter Wave / OM</span>
          </button>
        </div>
      )}

      {/* Floating WhatsApp Quick Button */}
      <a
        href="https://wa.me/221711158042?text=Bonjour,%20j'ai%20une%20question%20concernant%20la%20formation%20d'Aboubacar%20Diallo"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 sm:bottom-6 right-5 z-40 w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black flex items-center justify-center shadow-2xl shadow-emerald-500/50 hover:scale-110 transition-transform cursor-pointer border-2 border-white/30"
        title="Discuter avec nous sur WhatsApp"
      >
        <MessageSquare className="w-7 h-7 text-white fill-white" />
      </a>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
