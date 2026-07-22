import React from 'react';
import { useApp } from '../context/AppContext';
import { IMAGES_3D } from '../data/initialData';
import {
  CheckCircle2,
  Sparkles,
  Award,
  Globe,
  ShoppingCart,
  Zap,
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { courses, openCheckout } = useApp();
  const mainCourse = courses[0];

  return (
    <section id="about" className="py-16 sm:py-24 bg-slate-900 border-b border-slate-800 text-white relative overflow-hidden">
      
      {/* Background Subtle Glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-500/30">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>À Propos de Site Internet 221</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Pourquoi cette formation va totalement <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-amber-300 bg-clip-text text-transparent">changer votre vie</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Pendant des années, créer un site internet nécessitait de passer des mois à apprendre à coder en HTML, CSS, JavaScript et PHP, ou de payer des sommes exorbitantes (300 000 FCFA à 1 000 000 FCFA) à des agences web. L'Intelligence Artificielle a tout changé.
          </p>
        </div>

        {/* 2-Column Pitch & Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl p-3 bg-gradient-to-br from-blue-600/30 via-slate-800 to-slate-950 border border-slate-800 shadow-2xl overflow-hidden group">
              <img
                src={IMAGES_3D.creator}
                alt="3D Workstation Création de Site IA"
                className="w-full rounded-2xl object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Stat Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-950/90 backdrop-blur-md border border-slate-800 p-4 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                  <span>Temps moyen de création d'un site :</span>
                  <span className="text-emerald-400 font-extrabold">25 minutes</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-emerald-400 h-full w-[95%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black text-white leading-snug">
              Une méthode 100% pratique pensée pour le marché local & international
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Créé par <strong className="text-white">Aboubacar Diallo</strong>, consultant et formateur en transformation digitale basé à Dakar, <strong className="text-blue-400">Digital Sénégal Academy</strong> est né d'un constat simple : la plupart des entrepreneurs, commerçants, étudiants et freelances en Afrique perdent des opportunités énormes parce qu'ils n'ont pas de présence web professionnelle.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white">Résultats Éclair</h4>
                <p className="text-xs text-slate-400">
                  Pas de théorie inutile. Vous créez votre premier site web complet dès le premier jour de formation.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white">Rentabilité Maximale</h4>
                <p className="text-xs text-slate-400">
                  Une seule vente de site internet à un client vous rembourse 10x le prix de la formation.
                </p>
              </div>
            </div>

            {/* Bullet List */}
            <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Aucune installation de logiciels complexes : tout se fait en ligne depuis votre navigateur.</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Intégration fluide des solutions de paiement mobiles Wave et Orange Money.</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Modèles de devis, contrats et scripts de vente d'une valeur de 100 000 FCFA offerts gratuitement.</span>
              </div>
            </div>

            {/* CTA Button */}
            {mainCourse && (
              <div className="pt-4">
                <button
                  onClick={() => openCheckout(mainCourse)}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-sm sm:text-base shadow-xl shadow-blue-600/30 transition-all flex items-center gap-3 cursor-pointer"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Acheter la Formation (25 000 FCFA)</span>
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
