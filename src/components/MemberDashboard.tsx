import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  BookOpen,
  Award,
  Download,
  PlayCircle,
  CheckCircle,
  Clock,
  User,
  Sparkles,
  FileText,
  ShieldCheck,
} from 'lucide-react';

export const MemberDashboard: React.FC = () => {
  const {
    currentUser,
    courses,
    startCourseLMS,
    navigateToCourse,
    setActiveTab,
    siteSettings,
    isCourseCompleted,
    hasUserReviewedCourse,
    markAllChaptersCompleted,
  } = useApp();

  const [activeTabSection, setActiveTabSection] = useState<'courses' | 'certificates' | 'resources'>('courses');
  const [selectedCertificateCourse, setSelectedCertificateCourse] = useState<any | null>(null);

  // Enrolled courses details
  const enrolledCourses = courses.filter(c =>
    currentUser.enrolledCourseIds.includes(c.id)
  );

  return (
    <div className="bg-slate-950 text-white min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Member Profile Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center gap-5 relative z-10">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-blue-500 shadow-xl"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-white">{currentUser.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-bold uppercase">
                  Membre VIP
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400">{currentUser.email}</p>
              <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                <span>Inscrit le {currentUser.joinedDate}</span>
                <span>•</span>
                <span className="text-emerald-400 font-bold">
                  {enrolledCourses.length} formation(s) active(s)
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('catalog')}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 transition-all cursor-pointer flex items-center gap-2 shrink-0 relative z-10"
          >
            <BookOpen className="w-4 h-4" />
            <span>Explorer d'autres formations</span>
          </button>
        </div>

        {/* Member Tabs */}
        <div className="border-b border-slate-800 flex items-center gap-8 text-sm font-bold">
          <button
            onClick={() => setActiveTabSection('courses')}
            className={`pb-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTabSection === 'courses'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Mes Formations ({enrolledCourses.length})</span>
          </button>

          <button
            onClick={() => setActiveTabSection('certificates')}
            className={`pb-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTabSection === 'certificates'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Mes Certificats</span>
          </button>

          <button
            onClick={() => setActiveTabSection('resources')}
            className={`pb-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTabSection === 'resources'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>Centre de Ressources PDF</span>
          </button>
        </div>

        {/* Section 1: Mes Formations */}
        {activeTabSection === 'courses' && (
          <div className="space-y-6">
            {enrolledCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {enrolledCourses.map(course => {
                  // Calculate course chapters completion
                  const totalChapters = course.modules.reduce((acc, m) => acc + m.chapters.length, 0);
                  const completedChapters = course.modules.reduce((acc, m) => {
                    return acc + m.chapters.filter(ch => currentUser.completedChapterIds.includes(ch.id)).length;
                  }, 0);

                  const percent = Math.round((completedChapters / (totalChapters || 1)) * 100);
                  const completed = isCourseCompleted(course.id);
                  const reviewed = hasUserReviewedCourse(course.id);

                  return (
                    <div
                      key={course.id}
                      className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-5 flex flex-col justify-between hover:border-blue-500/50 transition-all space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="relative aspect-video rounded-xl overflow-hidden">
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-2 right-2 bg-slate-950/80 text-xs font-bold text-white px-2 py-0.5 rounded">
                            {percent}% fait
                          </div>
                        </div>

                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">
                          {course.category}
                        </span>
                        <h3 className="text-base font-bold text-white line-clamp-1">{course.title}</h3>

                        {/* Progress Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-slate-400">
                            <span>Progression</span>
                            <span className="font-bold text-white">{completedChapters} / {totalChapters} leçons</span>
                          </div>
                          <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-800/80">
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => startCourseLMS(course.id)}
                            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md"
                          >
                            <PlayCircle className="w-3.5 h-3.5" />
                            <span>Visionner</span>
                          </button>

                          <button
                            onClick={() => navigateToCourse(course.id)}
                            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <span>
                              {reviewed ? '★ Mon avis' : completed ? '★ Laisser un avis' : 'Avis & Fiche'}
                            </span>
                          </button>
                        </div>

                        {!completed && (
                          <button
                            onClick={() => markAllChaptersCompleted(course.id)}
                            className="w-full py-1.5 px-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 text-[10px] font-bold transition-colors cursor-pointer text-center"
                            title="Tester la fin de la formation pour débloquer les avis"
                          >
                            ⚡ Marquer comme 100% terminé (Test)
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center max-w-md mx-auto space-y-4">
                <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-lg font-bold text-white">Vous n'avez pas encore de formation active</h3>
                <p className="text-xs text-slate-400">
                  Découvrez notre catalogue pour accéder à vos premières compétences rentables.
                </p>
                <button
                  onClick={() => setActiveTab('catalog')}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs"
                >
                  Voir le catalogue
                </button>
              </div>
            )}
          </div>
        )}

        {/* Section 2: Mes Certificats */}
        {activeTabSection === 'certificates' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {enrolledCourses.map(course => (
                <div
                  key={course.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                      <Award className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-white">{course.title}</h3>
                    <p className="text-xs text-slate-400">Certificat officiel nominatif</p>
                  </div>

                  <button
                    onClick={() => setSelectedCertificateCourse(course)}
                    className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span>Afficher Certificat</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 3: Centre de Ressources PDF */}
        {activeTabSection === 'resources' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-400" />
              <span>Fichiers & Guides Téléchargeables</span>
            </h3>

            <div className="divide-y divide-slate-800">
              <div className="py-3 flex items-center justify-between text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span>Guide PDF - Lexique de l'Intelligence Artificielle.pdf</span>
                </div>
                <a href="#" download className="px-3 py-1 bg-blue-600 rounded text-white font-bold">
                  Télécharger (2.4 MB)
                </a>
              </div>

              <div className="py-3 flex items-center justify-between text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span>Aide-Mémoire Prompts ChatGPT & Claude.pdf</span>
                </div>
                <a href="#" download className="px-3 py-1 bg-blue-600 rounded text-white font-bold">
                  Télécharger (1.1 MB)
                </a>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Certificate Modal */}
      {selectedCertificateCourse && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-8 space-y-6 text-center relative shadow-2xl">
            
            <button
              onClick={() => setSelectedCertificateCourse(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white font-bold text-sm"
            >
              ✕ Fermer
            </button>

            {/* Certificate Canvas Frame */}
            <div className="border-4 border-amber-500/40 p-8 rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 space-y-4 relative">
              <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                <Award className="w-10 h-10" />
              </div>

              <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400 block">
                CERTIFICAT DE RÉUSSITE
              </span>

              <h2 className="text-2xl font-black text-white">
                Délivré à : <span className="text-blue-400">{currentUser.name}</span>
              </h2>

              <p className="text-xs text-slate-300 max-w-md mx-auto">
                Pour avoir complété avec succès la formation professionnelle intitulée :
              </p>

              <h3 className="text-lg font-bold text-amber-300">
                "{selectedCertificateCourse.title}"
              </h3>

              <div className="pt-6 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800">
                <div>
                  <span className="block font-bold text-white">Aboubacar Diallo</span>
                  <span>Fondateur & Formateur Principal</span>
                </div>
                <div>
                  <span className="block font-bold text-white">{siteSettings.siteName}</span>
                  <span>Certificat officiel #AD-2026-9481</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert('Téléchargement du certificat PDF démarré !')}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 mx-auto cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger le Certificat PDF HD</span>
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
