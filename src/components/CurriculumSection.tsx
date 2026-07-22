import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  FileText,
  PlayCircle,
  ShoppingCart,
  Sparkles,
  Lock,
} from 'lucide-react';

export const CurriculumSection: React.FC = () => {
  const { courses, openCheckout, siteSettings } = useApp();
  const mainCourse = courses[0];

  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(
    mainCourse?.modules[0]?.id || null
  );

  if (!mainCourse) return null;

  const toggleModule = (id: string) => {
    setExpandedModuleId(prev => (prev === id ? null : id));
  };

  return (
    <section id="curriculum" className="py-20 bg-slate-900 text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-widest">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>Programme de la formation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Contenu Détaillé de la Formation (<span className="bg-gradient-to-r from-blue-400 to-amber-300 bg-clip-text text-transparent">{mainCourse.modules.length} Modules • {mainCourse.lessonsCount} Leçons HD</span>)
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Un cursus 100% pratique pour maîtriser pas-à-pas les outils IA de création web et la monétisation auprès de clients.
          </p>
        </div>

        {/* Modules Accordion List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {mainCourse.modules.map((module, mIdx) => {
            const isExpanded = expandedModuleId === module.id;
            return (
              <div
                key={module.id}
                className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-xl transition-all"
              >
                {/* Module Header Button */}
                <button
                  onClick={() => toggleModule(module.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-900/80 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-2xl bg-blue-600/20 text-blue-400 font-black text-sm flex items-center justify-center shrink-0 border border-blue-500/30">
                      M{mIdx + 1}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-white">
                        {module.title}
                      </h3>
                      <span className="text-xs text-slate-400 block mt-0.5 font-medium">
                        {module.chapters.length} leçons vidéo HD incluses
                      </span>
                    </div>
                  </div>

                  {isExpanded ? (
                    <ChevronUp className="w-6 h-6 text-blue-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-slate-400 shrink-0" />
                  )}
                </button>

                {/* Chapters List */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 space-y-3 border-t border-slate-800/80 pt-4 bg-slate-900/40">
                    {module.chapters.map((chapter) => (
                      <div
                        key={chapter.id}
                        className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <PlayCircle className="w-4 h-4 text-blue-400 shrink-0" />
                            <h4 className="text-xs sm:text-sm font-bold text-slate-200">
                              {chapter.title}
                            </h4>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-500" />
                              {chapter.duration}
                            </span>
                          </div>
                        </div>

                        {chapter.description && (
                          <p className="text-xs text-slate-400 pl-7 leading-relaxed">
                            {chapter.description}
                          </p>
                        )}

                        {chapter.resources && chapter.resources.length > 0 && (
                          <div className="pl-7 pt-1 flex flex-wrap gap-2">
                            {chapter.resources.map((res, rIdx) => (
                              <span
                                key={rIdx}
                                className="inline-flex items-center gap-1 text-[10px] text-amber-300 font-bold bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20"
                              >
                                <FileText className="w-3 h-3 text-amber-400" />
                                <span>{res.name}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Buy Callout */}
        <div className="text-center pt-4 max-w-2xl mx-auto space-y-4">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 inline-flex items-center gap-3 text-xs text-slate-300">
            <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Débloquez l'accès complet à tous les modules immédiatement après votre paiement Wave / Orange Money.</span>
          </div>

          <div>
            <button
              onClick={() => openCheckout(mainCourse)}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-black text-sm sm:text-base shadow-2xl shadow-blue-600/40 hover:scale-105 transition-all inline-flex items-center gap-3 cursor-pointer border border-white/20"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Acheter la Formation et Débloquer l'Accès (25 000 FCFA)</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
