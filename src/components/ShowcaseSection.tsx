import React from 'react';
import { useApp } from '../context/AppContext';
import { IMAGES_3D } from '../data/initialData';
import { Sparkles, ExternalLink, CheckCircle2, Laptop, Award, ShoppingCart, Zap } from 'lucide-react';

export const ShowcaseSection: React.FC = () => {
  const { openCheckout, courses } = useApp();
  const mainCourse = courses[0];

  const showcaseItems = [
    {
      title: 'Site Vitrine Restaurant & Lounge Dakar',
      type: 'Restaurant / Hotellerie',
      time: '18 minutes de création',
      price: '350 000 FCFA vendu',
      desc: 'Menu digital interactif, réservation de table en ligne et géolocalisation Google Maps.',
      badge: 'Template IA v0',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Boutique E-Commerce Mode & Cosmétique Wave',
      type: 'E-Commerce / Retail',
      time: '25 minutes de création',
      price: '450 000 FCFA vendu',
      desc: 'Catalogue produits, paiement direct Wave & Orange Money et suivi de commande WhatsApp.',
      badge: 'Paiement Wave',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Site Institutionnel Agence de BTP & Immobilier',
      type: 'Corporate / BTP',
      time: '20 minutes de création',
      price: '500 000 FCFA vendu',
      desc: 'Présentation des projets, demande de devis en 1 clic et chatbot de service client IA.',
      badge: 'IA ChatGPT-4o',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Portfolio Freelance Consultant & Designer',
      type: 'Personal Branding',
      time: '12 minutes de création',
      price: '250 000 FCFA vendu',
      desc: 'Galerie de réalisations 3D, témoignages vidéo et prise de rendez-vous automatique.',
      badge: 'Framer IA',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <section id="results" className="py-20 bg-slate-900 border-b border-slate-800 text-white relative overflow-hidden">
      
      {/* Glow effect */}
      <div className="absolute -top-20 left-1/3 w-[500px] h-[300px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-black tracking-wider uppercase">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>RÉSULTATS CONCRETS & APERÇU FINAL</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Ce que vous saurez créer dès la fin de la formation.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Les visiteurs aiment voir le résultat final. Voici des exemples réels de sites web professionnels générés en moins de 20 minutes grâce à la méthode d'<strong className="text-white font-bold">Aboubacar Diallo</strong>.
          </p>
        </div>

        {/* Feature Banner: 3D Laptop Showcase */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-blue-500/30 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
          <div className="lg:col-span-7 space-y-5">
            <span className="px-3 py-1 rounded-md bg-amber-500/20 text-amber-300 font-extrabold text-xs uppercase border border-amber-500/30">
              QUALITÉ PROFESSIONNELLE GARANTIE
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              Des sites web fluides, 100% sur-mesure & adaptables sur mobile.
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Fini les sites lents ou mal présentés. Vous apprendrez à utiliser l'IA pour générer un code propre, des images 3D haute définition et des fonctionnalités avancées comme la réservation et la commande en ligne.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-2 text-xs font-bold text-slate-200">
              <div className="flex items-center gap-2 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Paiement Wave & Orange Money</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Design 3D Futuriste</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Nom de Domaine .SN ou .COM</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Optimisation Référencement Google</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden border border-blue-500/30 shadow-2xl group">
              <img
                src={IMAGES_3D.laptop}
                alt="3D Laptop Website Showcase"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* 4 Showcase Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcaseItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-950 border border-slate-800 hover:border-blue-500/50 rounded-2xl overflow-hidden shadow-xl transition-all hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 bg-blue-600 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-md shadow-md">
                    {item.badge}
                  </div>
                  <div className="absolute bottom-2 right-2 bg-slate-950/90 text-emerald-400 font-black text-xs px-2.5 py-1 rounded-md border border-slate-800 shadow-md">
                    {item.price}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest flex items-center justify-between">
                    <span>{item.type}</span>
                    <span className="text-slate-400">{item.time}</span>
                  </div>

                  <h4 className="text-base font-black text-white group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center text-xs font-bold text-slate-300 flex items-center justify-center gap-1.5 group-hover:border-blue-500/40 transition-colors">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Module {idx + 1} du programme</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="text-center pt-4">
          {mainCourse && (
            <button
              onClick={() => openCheckout(mainCourse)}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-black text-base shadow-xl shadow-blue-600/30 transition-all hover:scale-105 cursor-pointer inline-flex items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>S'inscrire pour apprendre à créer ces sites (25 000 FCFA)</span>
            </button>
          )}
        </div>

      </div>
    </section>
  );
};
