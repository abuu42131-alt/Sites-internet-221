import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Zap,
  Code2,
  DollarSign,
  Smartphone,
  CreditCard,
  Award,
  Sparkles,
  ShoppingCart,
  CheckCircle2,
  Clock,
  MessageSquare,
} from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const { courses, openCheckout } = useApp();
  const mainCourse = courses[0];

  const advantages = [
    {
      icon: Code2,
      title: 'Zéro Ligne de Code à Écrire',
      description: 'Aucune compétence en programmation n\'est requise. L\'Intelligence Artificielle génère les maquettes, la structure, les textes et le design automatiquement à votre place.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Zap,
      title: 'Création 10x Plus Rapide',
      description: 'Là où une agence met 3 semaines, vous créez un site web professionnel complet en moins de 30 minutes grâce aux prompts IA pré-optimisés.',
      color: 'from-amber-500 to-orange-500',
    },
    {
      icon: DollarSign,
      title: 'Compétence Rentable Immédiatement',
      description: 'Vendez des sites web clés en main à des PME, restaurants, médecins, boutiques et freelances locaux entre 150 000 FCFA et 500 000 FCFA par projet.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: CreditCard,
      title: 'Paiement Wave & Orange Money Intégré',
      description: 'Apprenez à intégrer les modules de paiement mobiles locaux sur vos sites pour permettre à vos clients d\'encaisser directement sur leur téléphone.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Smartphone,
      title: '100% Adapté Mobiles & Tablettes',
      description: 'Vos sites s\'affichent parfaitement sur tous les smartphones avec une vitesse de chargement ultra-rapide optimisée pour les connexions 4G/5G.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Award,
      title: 'Accompagnement VIP & Certificat',
      description: 'Rejoignez notre groupe privé WhatsApp pour échanger avec le formateur, poser vos questions et recevoir votre certificat officiel une fois le cours fini.',
      color: 'from-cyan-500 to-blue-600',
    },
  ];

  return (
    <section id="advantages" className="py-20 bg-slate-950 text-white relative border-b border-slate-900">
      
      {/* Glow Effects */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Pourquoi cette formation est unique</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Les <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-amber-300 bg-clip-text text-transparent">Avantages Imbattables</span> de la Formation
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Découvrez comment l'Intelligence Artificielle vous donne un avantage injuste pour concevoir des sites internet modernes et développer un business florissant sans aucun diplôme technique.
          </p>
        </div>

        {/* 6 Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-slate-900/90 border border-slate-800 rounded-3xl p-7 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-600/10 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-black text-white group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center text-[11px] font-bold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" />
                  <span>Avantage garanti dès le jour 1</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner Box */}
        <div className="bg-gradient-to-r from-blue-900/40 via-slate-900 to-indigo-900/40 border border-blue-500/30 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Prêt à créer votre premier site web par IA aujourd'hui ?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Rejoignez les +1 200 étudiants qui créent déjà des sites web d'exception avec paiement Wave & Orange Money.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            {mainCourse && (
              <button
                onClick={() => openCheckout(mainCourse)}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-black text-base shadow-xl shadow-blue-600/30 hover:scale-105 transition-all flex items-center justify-center gap-3 cursor-pointer border border-white/20"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Acheter Maintenant (25 000 FCFA)</span>
              </button>
            )}

            <a
              href="https://wa.me/221770000000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Une question ? WhatsApp VIP</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
