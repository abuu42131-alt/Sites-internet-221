import React from 'react';
import { MousePointerClick, PlayCircle, Trophy, ArrowRight, ShoppingCart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HowItWorksSection: React.FC = () => {
  const { courses, openCheckout } = useApp();
  const mainCourse = courses[0];

  const steps = [
    {
      number: '01',
      icon: MousePointerClick,
      title: '1. Inscription en 30 Secondes',
      description: 'Cliquez sur "Acheter maintenant" et choisissez de payer en toute sécurité via Wave ou Orange Money à 25 000 FCFA.',
    },
    {
      number: '02',
      icon: PlayCircle,
      title: '2. Suivez les Leçons Vidéo HD',
      description: 'Accédez à votre espace membre sur votre téléphone ou ordinateur. Apprenez pas-à-pas à manier les meilleurs outils d\'IA.',
    },
    {
      number: '03',
      icon: Trophy,
      title: '3. Créez & Vendez vos Sites Web',
      description: 'Publiez votre premier site web professionnel, obtenez votre certificat officiel et commencez à encaisser vos clients.',
    },
  ];

  return (
    <section className="py-20 bg-slate-950 text-white relative border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 rounded-full">
            Étape par étape
          </span>
          <h2 className="text-3xl sm:text-4xl font-black">Comment Ça Marche ?</h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Trois étapes simples pour passer de zéro à la maîtrise totale de la création web avec l'Intelligence Artificielle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 relative hover:border-blue-500/50 transition-all duration-300 group shadow-xl"
              >
                {/* Step Number Badge */}
                <div className="text-4xl font-black text-slate-800 group-hover:text-blue-500/20 transition-colors absolute top-6 right-6 select-none">
                  {step.number}
                </div>

                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        {mainCourse && (
          <div className="mt-12 text-center">
            <button
              onClick={() => openCheckout(mainCourse)}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-black text-sm sm:text-base shadow-xl shadow-blue-600/30 hover:scale-105 transition-all cursor-pointer border border-white/20"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Acheter Maintenant (25 000 FCFA)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
