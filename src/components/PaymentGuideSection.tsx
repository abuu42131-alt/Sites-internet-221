import React from 'react';
import { useApp } from '../context/AppContext';
import { IMAGES_3D } from '../data/initialData';
import {
  CreditCard,
  CheckCircle2,
  PhoneCall,
  Smartphone,
  ShieldCheck,
  ShoppingCart,
  Zap,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';

export const PaymentGuideSection: React.FC = () => {
  const { courses, openCheckout } = useApp();
  const mainCourse = courses[0];

  const steps = [
    {
      num: '01',
      title: 'Cliquez sur "Acheter maintenant"',
      desc: 'Sélectionnez le bouton d\'achat sur le site pour ouvrir le formulaire de commande sécurisé.',
      icon: ShoppingCart,
      badgeColor: 'bg-blue-500/20 text-blue-400',
    },
    {
      num: '02',
      title: 'Choisissez Wave ou Orange Money',
      desc: 'Sélectionnez votre moyen de paiement Mobile Money préféré et entrez votre numéro de téléphone (Sénégal / Afrique).',
      icon: Smartphone,
      badgeColor: 'bg-cyan-500/20 text-cyan-400',
    },
    {
      num: '03',
      title: 'Validez le transfert sur votre mobile',
      desc: 'Vous recevez une notification Push ou un message USSD sur votre téléphone. Saisissez votre code secret Mobile Money pour confirmer.',
      icon: Zap,
      badgeColor: 'bg-orange-500/20 text-orange-400',
    },
    {
      num: '04',
      title: 'Accès Immédiat & Automatique',
      desc: 'Votre espace membre est débloqué à l\'instant même ! Vous pouvez commencer à regarder les vidéos HD tout de suite.',
      icon: CheckCircle2,
      badgeColor: 'bg-emerald-500/20 text-emerald-400',
    },
  ];

  return (
    <section id="payment-guide" className="py-20 bg-slate-900 text-white border-b border-slate-800 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-black uppercase tracking-widest">
            <CreditCard className="w-3.5 h-3.5 text-amber-400" />
            <span>PAIEMENT MOBILE MONEY SÉNÉGAL</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Comment Payer Facilement par <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-orange-400 bg-clip-text text-transparent">Wave & Orange Money</span> ?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Pas besoin de carte bancaire ! Nous acceptons les paiements directs par Wave, Orange Money et Free Money avec un déblocage automatique instantané de vos accès.
          </p>
        </div>

        {/* Payment Methods Cards Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          
          {/* Wave Card */}
          <div className="bg-slate-950 border-2 border-cyan-500/40 rounded-3xl p-6 sm:p-8 space-y-4 relative overflow-hidden group hover:border-cyan-400 transition-all shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500 text-slate-950 font-black text-xl flex items-center justify-center shadow-lg shadow-cyan-500/30">
                  W
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">Wave Sénégal</h3>
                  <span className="text-xs text-cyan-300 font-bold">Transfert 0% de frais</span>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-black border border-emerald-500/30">
                ✓ Actif & Instantané
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Payez directement depuis l'application Wave sur votre téléphone. Scannez le QR Code ou saisissez votre numéro Wave pour valider la commande en 5 secondes.
            </p>

            <div className="pt-2 text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Transaction 100% sécurisée et cryptée par Wave
            </div>
          </div>

          {/* Orange Money Card */}
          <div className="bg-slate-950 border-2 border-orange-500/40 rounded-3xl p-6 sm:p-8 space-y-4 relative overflow-hidden group hover:border-orange-400 transition-all shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white font-black text-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                  OM
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">Orange Money</h3>
                  <span className="text-xs text-orange-300 font-bold">Sénégal & Afrique de l'Ouest</span>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-black border border-emerald-500/30">
                ✓ Actif & Instantané
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Saisissez votre numéro Orange Money (#144# ou App Max it). Recevez la demande de confirmation et entrez votre code PIN secret pour valider.
            </p>

            <div className="pt-2 text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-orange-400" /> Validation instantanée par SMS de confirmation
            </div>
          </div>

        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="space-y-6">
          <h3 className="text-xl sm:text-2xl font-black text-white text-center">
            Les 4 étapes simples pour débloquer votre formation :
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-800 rounded-2xl p-6 relative space-y-3 hover:border-blue-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-black ${step.badgeColor}`}>
                      Étape {step.num}
                    </span>
                    <StepIcon className="w-5 h-5 text-slate-400" />
                  </div>

                  <h4 className="text-base font-bold text-white leading-snug">
                    {step.title}
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Big Action Box with 3D Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-950 border border-amber-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-extrabold uppercase tracking-wider inline-block">
              🔥 TARIF SPÉCIAL : 25 000 FCFA (AU LIEU DE 50 000 FCFA)
            </span>

            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Payer par Wave ou Orange Money et Commencer la Formation Maintenant
            </h3>

            <p className="text-xs sm:text-sm text-slate-300">
              Inscrivez-vous en 30 secondes. Accès illimité à vie aux leçons vidéos HD, aux fichiers sources et au groupe WhatsApp d'entraide.
            </p>

            {mainCourse && (
              <div className="pt-2">
                <button
                  onClick={() => openCheckout(mainCourse)}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-black text-base sm:text-lg shadow-2xl shadow-blue-600/40 hover:scale-105 transition-all flex items-center justify-center gap-3 cursor-pointer border border-white/20"
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span>Acheter par Wave / Orange Money (25 000 FCFA)</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <img
              src={IMAGES_3D.payment}
              alt="3D Illustration Paiement Mobile Wave Orange Money"
              className="w-full rounded-2xl object-cover border border-slate-800 shadow-xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
