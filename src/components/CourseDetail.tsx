import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CourseReviewsSection } from './CourseReviewsSection';
import {
  Star,
  Clock,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  PlayCircle,
  FileText,
  Award,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  User,
  Sparkles,
  Lock,
  MessageSquare,
} from 'lucide-react';

export const CourseDetail: React.FC = () => {
  const {
    selectedCourse,
    siteSettings,
    currentUser,
    openCheckout,
    startCourseLMS,
    setActiveTab,
    getCourseRatingStats,
  } = useApp();

  const [openModuleIds, setOpenModuleIds] = useState<string[]>(
    selectedCourse ? [selectedCourse.modules[0]?.id || ''] : []
  );

  const [activeTabSection, setActiveTabSection] = useState<'programme' | 'description' | 'formateur' | 'avis'>('programme');
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

  if (!selectedCourse) {
    return (
      <div className="py-20 text-center text-slate-400">
        <p>Aucune formation sélectionnée.</p>
        <button
          onClick={() => setActiveTab('catalog')}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold"
        >
          Retour au catalogue
        </button>
      </div>
    );
  }

  const stats = getCourseRatingStats(selectedCourse.id);
  const isEnrolled = currentUser.enrolledCourseIds.includes(selectedCourse.id);

  const toggleModule = (id: string) => {
    setOpenModuleIds(prev =>
      prev.includes(id) ? prev.filter(mId => mId !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen pb-20">
      
      {/* High-Impact Hero Banner */}
      <div className="relative bg-slate-900 border-b border-slate-800 pt-10 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src={selectedCourse.bannerImage}
            alt={selectedCourse.title}
            className="w-full h-full object-cover blur-sm"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/70" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 font-bold text-xs border border-blue-500/30">
                  {selectedCourse.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 font-medium text-xs">
                  {selectedCourse.level}
                </span>
                {selectedCourse.isBestseller && (
                  <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-xs uppercase flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Bestseller
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
                {selectedCourse.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                {selectedCourse.shortDescription}
              </p>

              {/* Rating & Metadata */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300 pt-2">
                <button
                  onClick={() => setActiveTabSection('avis')}
                  className="flex items-center gap-1.5 text-amber-400 font-bold hover:underline cursor-pointer transition-all"
                >
                  <Star className="w-5 h-5 fill-amber-400" />
                  <span className="text-white text-base">{stats.average.toFixed(1)}</span>
                  <span className="text-slate-400 font-normal">
                    ({stats.count} avis d'élèves)
                  </span>
                </button>

                <div className="flex items-center gap-2 text-slate-300">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span>{selectedCourse.duration} de vidéo</span>
                </div>

                <div className="flex items-center gap-2 text-slate-300">
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  <span>
                    {selectedCourse.modulesCount} modules • {selectedCourse.lessonsCount} leçons
                  </span>
                </div>
              </div>

              {/* Instructor snippet */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <img
                  src={selectedCourse.instructor.avatar}
                  alt={selectedCourse.instructor.name}
                  className="w-10 h-10 rounded-full object-cover border border-blue-500/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="text-xs text-slate-400 block">Créé par</span>
                  <span className="text-sm font-bold text-white">{selectedCourse.instructor.name}</span>
                  <span className="text-xs text-slate-400 ml-2">({selectedCourse.instructor.role})</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Content Layout + Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Details Tabs */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* "Ce que vous allez apprendre" Box */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                <span>Ce que vous allez apprendre dans cette formation</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedCourse.whatYouWillLearn.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="border-b border-slate-800 flex flex-wrap items-center gap-6 sm:gap-8 text-sm font-bold">
              <button
                onClick={() => setActiveTabSection('programme')}
                className={`pb-3 border-b-2 transition-colors cursor-pointer ${
                  activeTabSection === 'programme'
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Programme ({selectedCourse.modules.length} Modules)
              </button>

              <button
                onClick={() => setActiveTabSection('description')}
                className={`pb-3 border-b-2 transition-colors cursor-pointer ${
                  activeTabSection === 'description'
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Description
              </button>

              <button
                onClick={() => setActiveTabSection('formateur')}
                className={`pb-3 border-b-2 transition-colors cursor-pointer ${
                  activeTabSection === 'formateur'
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Le Formateur
              </button>

              <button
                onClick={() => setActiveTabSection('avis')}
                className={`pb-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
                  activeTabSection === 'avis'
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <span>Avis & Notes</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 text-xs font-black border border-amber-500/30">
                  ★ {stats.average.toFixed(1)} ({stats.count})
                </span>
              </button>
            </div>

            {/* Section 1: Programme Détaillé (Modules Accordion) */}
            {activeTabSection === 'programme' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{selectedCourse.modules.length} modules de cours</span>
                  <button
                    onClick={() => {
                      if (openModuleIds.length === selectedCourse.modules.length) {
                        setOpenModuleIds([]);
                      } else {
                        setOpenModuleIds(selectedCourse.modules.map(m => m.id));
                      }
                    }}
                    className="text-blue-400 font-semibold hover:underline"
                  >
                    {openModuleIds.length === selectedCourse.modules.length
                      ? 'Tout fermer'
                      : 'Tout développer'}
                  </button>
                </div>

                <div className="space-y-3">
                  {selectedCourse.modules.map((module, mIdx) => {
                    const isOpen = openModuleIds.includes(module.id);
                    return (
                      <div
                        key={module.id}
                        className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all"
                      >
                        <button
                          onClick={() => toggleModule(module.id)}
                          className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left hover:bg-slate-850/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 font-extrabold text-xs flex items-center justify-center shrink-0">
                              M{mIdx + 1}
                            </span>
                            <div>
                              <h3 className="text-base font-bold text-white">{module.title}</h3>
                              <p className="text-xs text-slate-400 mt-0.5">
                                {module.chapters.length} leçons vidéo
                              </p>
                            </div>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 text-slate-400" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-slate-400" />
                          )}
                        </button>

                        {/* Chapters list */}
                        {isOpen && (
                          <div className="border-t border-slate-800/80 bg-slate-950/60 divide-y divide-slate-800/60">
                            {module.chapters.map((chapter) => {
                              return (
                                <div
                                  key={chapter.id}
                                  className="p-4 flex items-center justify-between gap-4 hover:bg-slate-900/60 transition-colors"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className="p-1.5 rounded bg-slate-800 text-blue-400">
                                      <PlayCircle className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <span className="text-sm font-medium text-slate-200 block">
                                        {chapter.title}
                                      </span>
                                      {chapter.description && (
                                        <p className="text-xs text-slate-400 line-clamp-1">
                                          {chapter.description}
                                        </p>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-3 text-xs text-slate-400 shrink-0">
                                    <span>{chapter.duration}</span>
                                    {isEnrolled ? (
                                      <button
                                        onClick={() => startCourseLMS(selectedCourse.id, chapter.id)}
                                        className="px-2.5 py-1 rounded bg-blue-600 text-white font-bold hover:bg-blue-500 cursor-pointer"
                                      >
                                        Visionner
                                      </button>
                                    ) : (
                                      <Lock className="w-4 h-4 text-slate-600" />
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Section 2: Description & Prérequis */}
            {activeTabSection === 'description' && (
              <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                  <h3 className="text-lg font-bold text-white">Présentation complète</h3>
                  <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                    {selectedCourse.fullDescription}
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                  <h3 className="text-lg font-bold text-white">Prérequis</h3>
                  <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                    {selectedCourse.prerequisites.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Section 3: Formateur */}
            {activeTabSection === 'formateur' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start">
                <img
                  src={selectedCourse.instructor.avatar}
                  alt={selectedCourse.instructor.name}
                  className="w-20 h-20 rounded-2xl object-cover border border-blue-500/30 shadow-lg shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">{selectedCourse.instructor.name}</h3>
                  <p className="text-xs font-semibold text-blue-400">{selectedCourse.instructor.role}</p>
                  <p className="text-sm text-slate-300 leading-relaxed pt-1">
                    {selectedCourse.instructor.bio}
                  </p>
                </div>
              </div>
            )}

            {/* Section 4: Avis & Notes */}
            {activeTabSection === 'avis' && (
              <CourseReviewsSection courseId={selectedCourse.id} />
            )}

            {/* Always show CourseReviewsSection below other tabs as well for rich content */}
            {activeTabSection !== 'avis' && (
              <div className="pt-8 border-t border-slate-800">
                <CourseReviewsSection courseId={selectedCourse.id} />
              </div>
            )}

          </div>

          {/* Right Sticky Purchase Sidebar Card */}
          <div className="lg:col-span-4 relative">
            <div className="sticky top-28 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl shadow-blue-950/40">
              
              {/* Thumbnail / Video Trailer */}
              <div
                onClick={() => setIsPreviewModalOpen(true)}
                className="relative rounded-2xl overflow-hidden aspect-video group cursor-pointer border border-slate-700/80"
              >
                <img
                  src={selectedCourse.thumbnail}
                  alt={selectedCourse.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-8 h-8" />
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 bg-slate-950/80 text-[11px] font-bold text-white px-2 py-0.5 rounded">
                  Aperçu vidéo
                </div>
              </div>

              {/* Price & Buy Button */}
              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-white">
                      {selectedCourse.price} {siteSettings.currency}
                    </span>
                    {selectedCourse.originalPrice > selectedCourse.price && (
                      <span className="text-sm text-slate-500 line-through font-medium">
                        {selectedCourse.originalPrice} {siteSettings.currency}
                      </span>
                    )}
                  </div>
                  {selectedCourse.originalPrice > selectedCourse.price && (
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded">
                      Économisez{' '}
                      {selectedCourse.originalPrice - selectedCourse.price}{' '}
                      {siteSettings.currency}
                    </span>
                  )}
                </div>

                {isEnrolled ? (
                  <button
                    onClick={() => startCourseLMS(selectedCourse.id)}
                    className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PlayCircle className="w-5 h-5" />
                    <span>Accéder au lecteur vidéo</span>
                  </button>
                ) : (
                  <button
                    onClick={() => openCheckout(selectedCourse)}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-base shadow-xl shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>S'inscrire maintenant</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Guarantees List */}
              <div className="space-y-2.5 pt-4 border-t border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span>Accès illimité à vie</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Certificat de réussite inclus</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span>Ressources PDF et fichiers téléchargeables</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Garantie Satisfait ou Remboursé 30 jours</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Trailer Video Preview Modal */}
      {isPreviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl space-y-4 p-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Extrait Vidéo - {selectedCourse.title}</h3>
              <button
                onClick={() => setIsPreviewModalOpen(false)}
                className="text-slate-400 hover:text-white font-bold text-sm"
              >
                Fermer
              </button>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden bg-black">
              <video
                src={selectedCourse.modules[0]?.chapters[0]?.videoUrl}
                controls
                autoPlay
                className="w-full h-full"
              >
                Votre navigateur ne supporte pas la vidéo.
              </video>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
