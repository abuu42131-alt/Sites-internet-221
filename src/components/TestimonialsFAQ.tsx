import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Star,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  ArrowRight,
  Quote,
  Sparkles,
  ShoppingCart,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export const TestimonialsFAQ: React.FC = () => {
  const { testimonials, faqs, courses, openCheckout } = useApp();
  const mainCourse = courses[0];
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenFaqId(prev => (prev === id ? null : id));
  };

  return (
    <div className="bg-slate-950 text-white space-y-20 py-20 border-b border-slate-900">
      
      {/* 1. Testimonials Section */}
      <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Retours d'expérience vérifiés</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
            Ce Que Disent Nos Élèves à Dakar et en Afrique
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Découvrez comment plus de 1 200 étudiants ont appris à créer et vendre des sites web professionnels avec l'IA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(t => (
            <div
              key={t.id}
              className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 relative space-y-4 hover:border-blue-500/40 transition-all flex flex-col justify-between shadow-2xl"
            >
              <Quote className="w-8 h-8 text-blue-500/20 absolute top-6 right-6 pointer-events-none" />

              <div className="space-y-3">
                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-slate-400 ml-1">5.0 / 5</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-blue-500/40 shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-black text-white flex items-center gap-1.5">
                    <span>{t.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </h4>
                  <span className="text-xs text-slate-400 block">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-black uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Foire Aux Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black">Tout Ce Que Vous Devez Savoir Avant d'Acheter</h2>
        </div>

        <div className="space-y-4">
          {faqs.map(faq => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 text-left font-bold text-sm sm:text-base text-white flex items-center justify-between gap-4 hover:bg-slate-850/50 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-blue-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Final High-Converting CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-amber-600 rounded-3xl p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-white/10 blur-3xl rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-4">
            <span className="px-3.5 py-1 rounded-full bg-white/20 text-white text-xs font-black uppercase tracking-wider inline-block">
              🔥 OFFRE LIMITÉE SÉNÉGAL — 25 000 FCFA
            </span>

            <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              Passez à l'action dès aujourd'hui et maîtrisez la création web avec l'IA !
            </h2>

            <p className="text-blue-100 text-sm sm:text-base">
              Paiement facile par Wave ou Orange Money. Accès illimité à vie, certificat nominatif et support VIP inclus.
            </p>

            {mainCourse && (
              <div className="pt-2">
                <button
                  onClick={() => openCheckout(mainCourse)}
                  className="px-8 py-4 rounded-2xl bg-white text-slate-950 font-black text-base sm:text-lg hover:bg-amber-300 shadow-2xl hover:scale-105 transition-all inline-flex items-center gap-3 cursor-pointer"
                >
                  <ShoppingCart className="w-6 h-6 text-slate-950" />
                  <span>Acheter Maintenant (25 000 FCFA)</span>
                  <ArrowRight className="w-5 h-5 text-slate-950" />
                </button>
              </div>
            )}

            <div className="pt-2 text-xs text-blue-200 flex items-center justify-center gap-1 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>Garantie Satisfait ou Remboursé 100% sans justification</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
