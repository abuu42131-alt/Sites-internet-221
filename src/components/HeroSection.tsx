import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { IMAGES_3D } from '../data/initialData';
import {
  ArrowRight,
  Sparkles,
  Users,
  Star,
  ShieldCheck,
  ShoppingCart,
  Clock,
  CheckCircle2,
  Zap,
  Award,
  Play,
  X,
  UserPlus,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { siteSettings, courses, openCheckout, openAuthModal } = useApp();

  const mainCourse = courses[0];

  // Video Teaser Modal State
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Countdown timer logic (for urgency)
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 4, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden bg-slate-950 text-white pt-10 pb-16 md:pt-16 md:pb-24 border-b border-slate-900">
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-10 right-10 w-[350px] h-[350px] bg-amber-500/10 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Urgent Promo Bar Banner */}
        <div className="max-w-3xl mx-auto mb-8 bg-gradient-to-r from-amber-500/20 via-blue-600/20 to-indigo-600/20 border border-amber-500/40 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-lg">
          <div className="flex items-center gap-2 text-amber-300 text-xs sm:text-sm font-extrabold">
            <Zap className="w-5 h-5 text-amber-400 shrink-0 animate-bounce" />
            <span>Offre de lancement d'Aboubacar Diallo : -50% aujourd'hui !</span>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold bg-slate-950/80 px-3 py-1.5 rounded-xl border border-amber-500/30 text-amber-400">
            <Clock className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Offre expire dans : </span>
            <span className="text-white bg-amber-500/20 px-1.5 py-0.5 rounded">
              {String(timeLeft.hours).padStart(2, '0')}h
            </span>
            <span>:</span>
            <span className="text-white bg-amber-500/20 px-1.5 py-0.5 rounded">
              {String(timeLeft.minutes).padStart(2, '0')}m
            </span>
            <span>:</span>
            <span className="text-white bg-amber-500/20 px-1.5 py-0.5 rounded">
              {String(timeLeft.seconds).padStart(2, '0')}s
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Sales Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-black tracking-wider uppercase shadow-md">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>PAR ABOUBACAR DIALLO • FORMATION IA WEB PAS-À-PAS</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12]">
              Devenez <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-amber-300 bg-clip-text text-transparent">créateur de sites web avec l'IA</span> en seulement quelques heures.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              Apprenez à créer et vendre des sites web professionnels sans savoir coder. La méthode ultime créée par <strong className="text-white font-bold">Aboubacar Diallo</strong> pour concevoir, publier et monétiser vos projets digitaux !
              <span className="block mt-2 font-semibold text-amber-300">
                ⚡ Plus de 1 200 étudiants déjà formés avec succès au Sénégal et en Afrique !
              </span>
            </p>

            {/* Payment Icons Badges */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-center lg:justify-start gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Paiement 100% sécurisé avec déblocage instantané :</span>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <div className="px-3.5 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-black text-xs flex items-center gap-2 shadow-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                  <span>WAVE SÉNÉGAL</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-300 font-black text-xs flex items-center gap-2 shadow-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-ping" />
                  <span>ORANGE MONEY</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs">
                  FREE MONEY
                </div>
              </div>
            </div>

            {/* Big Action CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              {mainCourse && (
                <button
                  onClick={() => openCheckout(mainCourse)}
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-black text-base shadow-2xl shadow-blue-600/40 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer border border-white/20 group"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Acheter Maintenant — 25 000 FCFA</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              )}

              <button
                onClick={() => openAuthModal('register')}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-slate-900 border border-blue-500/40 hover:border-blue-400 text-blue-300 font-extrabold text-base transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <UserPlus className="w-5 h-5 text-cyan-400" />
                <span>S'inscrire</span>
              </button>
            </div>

            {/* High-Impact Guarantees */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-slate-400">
              <div className="flex items-center gap-1.5 font-semibold text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Accès Immédiat aux vidéos HD</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold text-slate-300">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Certificat d'Aboubacar Diallo</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold text-slate-300">
                <Users className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Groupe WhatsApp Privé VIP</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Render Illustration Card & Video Teaser */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* 3D Image & Teaser Player Container */}
              <div className="relative rounded-3xl p-2.5 bg-gradient-to-b from-blue-600/40 via-slate-800 to-slate-900 border border-blue-500/30 shadow-2xl shadow-blue-950/80 overflow-hidden group">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                  <img
                    src={IMAGES_3D.hero}
                    alt="Création de sites web 3D avec l'Intelligence Artificielle"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />

                  {/* Play Video Teaser Button */}
                  <button
                    onClick={() => setIsVideoOpen(true)}
                    className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-blue-600/90 hover:bg-amber-500 text-white hover:text-slate-950 shadow-2xl flex items-center justify-center transition-all scale-100 hover:scale-110 cursor-pointer border-4 border-white/30 backdrop-blur-sm group/play"
                  >
                    <Play className="w-8 h-8 ml-1 fill-current group-hover/play:scale-110 transition-transform" />
                  </button>

                  <div className="absolute top-3 right-3 bg-blue-600 text-white font-extrabold text-[11px] px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
                    <span>Présentation par Aboubacar Diallo</span>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-3 left-3 bg-slate-950/90 backdrop-blur-md border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-2">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-black text-white">4.9 / 5</span>
                    <span className="text-[10px] text-slate-400">(1 240 avis)</span>
                  </div>

                  {/* Bottom Price Tag Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 bg-slate-950/95 backdrop-blur-md border border-slate-800 p-3.5 rounded-2xl flex items-center justify-between gap-3 shadow-xl">
                    <div>
                      <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block">
                        TARIF SPÉCIAL SÉNÉGAL
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-lg font-black text-emerald-400">25 000 FCFA</span>
                        <span className="text-xs text-slate-500 line-through">50 000 FCFA</span>
                      </div>
                    </div>
                    {mainCourse && (
                      <button
                        onClick={() => openCheckout(mainCourse)}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-colors cursor-pointer shrink-0"
                      >
                        Profiter à -50%
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Wave / Orange Money Instant */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-slate-900/95 backdrop-blur-md border border-slate-800 p-3.5 rounded-2xl shadow-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-black">
                  ✓
                </div>
                <div>
                  <div className="text-xs font-black text-white">Wave & Orange Money</div>
                  <div className="text-[10px] text-emerald-400 font-bold">Accès automatique immédiat</div>
                </div>
              </div>

              {/* Floating Badge 2: Students Count */}
              <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-slate-900/95 backdrop-blur-md border border-slate-800 p-3.5 rounded-2xl shadow-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">+1 200 Étudiants</div>
                  <div className="text-[10px] text-slate-400 font-medium">Formés par Aboubacar Diallo</div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Presentation Video Teaser Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-blue-500/30 rounded-3xl max-w-3xl w-full p-4 sm:p-6 relative space-y-4 shadow-2xl animate-fadeIn">
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Vidéo de Présentation par Aboubacar Diallo</span>
              </h3>
              <p className="text-xs text-slate-400">
                Découvrez ce que vous allez apprendre et comment vous allez pouvoir créer et vendre des sites web grâce à l'IA.
              </p>
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden bg-black border border-slate-800 relative">
              <iframe
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Vidéo de Présentation - Aboubacar Diallo"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="text-xs text-slate-300 font-semibold">
                🎓 Accès complet aux 5 modules vidéo HD de la formation après paiement.
              </div>
              {mainCourse && (
                <button
                  onClick={() => {
                    setIsVideoOpen(false);
                    openCheckout(mainCourse);
                  }}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all shadow-lg flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>S'inscrire à la formation (25 000 FCFA)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

