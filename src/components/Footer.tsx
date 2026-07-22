import React from 'react';
import { useApp } from '../context/AppContext';
import { Globe, ShieldCheck, Mail, ArrowRight, Smartphone, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const { siteSettings, setActiveTab } = useApp();

  const scrollToSection = (id: string) => {
    if (window.location.pathname !== '/') setActiveTab('home');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">{siteSettings.siteName}</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              La plateforme référence pour apprendre à créer des sites web professionnels avec l'Intelligence Artificielle sans savoir coder.
            </p>

            {/* Mobile Payment Badges */}
            <div className="pt-2 space-y-2">
              <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Moyens de Paiement Acceptés au Sénégal :
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="px-3 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-cyan-400" /> Wave Sénégal
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-300 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-orange-400" /> Orange Money
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                  Free Money
                </span>
              </div>
            </div>
          </div>

          {/* Quick Section Links */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-300">
              <li>
                <button onClick={() => scrollToSection('hero')} className="hover:text-blue-400 transition-colors">
                  Accueil
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-blue-400 transition-colors">
                  À propos
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('advantages')} className="hover:text-blue-400 transition-colors">
                  Avantages
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('curriculum')} className="hover:text-blue-400 transition-colors">
                  Programme du cours
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('payment-guide')} className="hover:text-amber-400 transition-colors text-amber-300">
                  Paiement Wave / OM
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4">Espace & Support</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-300">
              <li>
                <button onClick={() => setActiveTab('member-dashboard')} className="hover:text-blue-400 transition-colors">
                  Mon Espace Membre
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('testimonials')} className="hover:text-blue-400 transition-colors">
                  Avis Élèves
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('faq')} className="hover:text-blue-400 transition-colors">
                  FAQ & Aide
                </button>
              </li>
              <li>
                <a
                  href="https://wa.me/221711158042?text=Bonjour,%20j'ai%20une%20question%20concernant%20la%20formation%20d'Aboubacar%20Diallo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-emerald-400 font-bold"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Support WhatsApp VIP (+221 71 115 80 42)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4">Contact</h4>
            <p className="text-xs text-slate-400 mb-3">
              Besoin d'une assistance directe ?
            </p>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-medium">
                📧 {siteSettings.contactEmail}
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-medium">
                📞 {siteSettings.contactPhone || '+221 71 115 80 42'}
              </div>
              <a
                href="https://wa.me/221711158042?text=Bonjour,%20j'ai%20une%20question%20concernant%20la%20formation%20d'Aboubacar%20Diallo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp VIP (+221 71 115 80 42)</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Aboubacar Diallo – Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Conditions d'Utilisation</span>
            <span className="hover:text-slate-400 cursor-pointer flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Transactions Sécurisées
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
