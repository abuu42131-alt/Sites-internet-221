import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Globe,
  BookOpen,
  User,
  ShieldCheck,
  Menu,
  X,
  Sparkles,
  LayoutDashboard,
  ShoppingCart,
  PhoneCall,
  CreditCard,
  Search,
  LogIn,
  UserPlus,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    siteSettings,
    currentUser,
    isLoggedIn,
    isAdmin,
    setIsAdmin,
    courses,
    openCheckout,
    openAuthModal,
    handleLogout,
    searchQuery,
    setSearchQuery,
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);

  const mainCourse = courses[0];

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    if (activeTab !== 'home') {
      setActiveTab('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-white shadow-2xl">
      
      {/* Top Announcement Bar */}
      {siteSettings.announcementBanner && (
        <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-amber-600 text-white text-xs md:text-sm py-2 px-4 text-center font-extrabold flex items-center justify-center gap-2 shadow-inner tracking-wide">
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse shrink-0" />
          <span className="truncate">{siteSettings.announcementBanner}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div
          onClick={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform border border-blue-400/30">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
              <span>{siteSettings.logoText}</span>
              <span className="px-1.5 py-0.5 rounded-md bg-blue-500/20 text-blue-400 text-[10px] font-extrabold border border-blue-500/30">
                SÉNÉGAL
              </span>
            </span>
            <span className="block text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
              Formation IA Web Sans Coder
            </span>
          </div>
        </div>

        {/* Navigation Desktop Section Items */}
        <nav className="hidden lg:flex items-center gap-5 text-xs xl:text-sm font-bold text-slate-300">
          <button
            onClick={() => scrollToSection('hero')}
            className="hover:text-blue-400 transition-colors cursor-pointer py-1"
          >
            Accueil
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="hover:text-blue-400 transition-colors cursor-pointer py-1"
          >
            À propos
          </button>
          <button
            onClick={() => scrollToSection('advantages')}
            className="hover:text-blue-400 transition-colors cursor-pointer py-1"
          >
            Avantages
          </button>
          <button
            onClick={() => scrollToSection('curriculum')}
            className="hover:text-blue-400 transition-colors cursor-pointer py-1"
          >
            Programme
          </button>
          <button
            onClick={() => scrollToSection('payment-guide')}
            className="hover:text-amber-400 transition-colors cursor-pointer py-1 flex items-center gap-1 text-amber-300"
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Paiement Wave/OM</span>
          </button>
          <button
            onClick={() => scrollToSection('testimonials')}
            className="hover:text-blue-400 transition-colors cursor-pointer py-1"
          >
            Témoignages
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="hover:text-blue-400 transition-colors cursor-pointer py-1"
          >
            FAQ
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="hover:text-blue-400 transition-colors cursor-pointer py-1"
          >
            Contact
          </button>
        </nav>

        {/* Actions Right */}
        <div className="hidden sm:flex items-center gap-2.5">
          
          {/* Search Toggle / Input */}
          <div className="relative flex items-center">
            {showSearchBar ? (
              <div className="flex items-center gap-1 bg-slate-900 border border-blue-500/50 rounded-xl px-2.5 py-1.5 animate-fadeIn">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Rechercher une leçon ou un cours..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none w-44"
                  autoFocus
                />
                <button
                  onClick={() => {
                    setShowSearchBar(false);
                    setSearchQuery('');
                  }}
                  className="text-slate-400 hover:text-white p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowSearchBar(true)}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
                title="Rechercher des leçons ou du contenu"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Auth Buttons / Member Area */}
          {isLoggedIn ? (
            <button
              onClick={() => setActiveTab('member-dashboard')}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span className="hidden xl:inline">Espace Membre</span>
            </button>
          ) : (
            <>
              <button
                onClick={() => openAuthModal('login')}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-blue-400" />
                <span>Connexion</span>
              </button>

              <button
                onClick={() => openAuthModal('register')}
                className="px-3.5 py-2 rounded-xl bg-blue-600/20 border border-blue-500/40 hover:bg-blue-600/30 text-blue-300 text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5 text-cyan-400" />
                <span>S'inscrire</span>
              </button>
            </>
          )}

          {/* Admin Toggle */}
          <button
            onClick={() => {
              setIsAdmin(!isAdmin);
              if (!isAdmin) setActiveTab('admin-panel');
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
              isAdmin
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
            title="Activer le mode administrateur pour modifier les prix, textes, et cours"
          >
            <ShieldCheck className="w-4 h-4" />
            <span className="hidden xl:inline">{isAdmin ? 'Admin' : 'CMS'}</span>
          </button>

          {/* Primary CTA "Acheter Maintenant" */}
          {mainCourse && (
            <button
              onClick={() => openCheckout(mainCourse)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-black text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center gap-1.5 cursor-pointer border border-white/20 animate-pulse hover:animate-none"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Acheter (25.000 FCFA)</span>
            </button>
          )}

        </div>

        {/* Mobile menu icon */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-fadeIn text-sm">
          <div className="grid grid-cols-2 gap-2 font-bold text-slate-200">
            <button
              onClick={() => scrollToSection('hero')}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left"
            >
              🏠 Accueil
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left"
            >
              💡 À propos
            </button>
            <button
              onClick={() => scrollToSection('advantages')}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left"
            >
              ⚡ Avantages
            </button>
            <button
              onClick={() => scrollToSection('curriculum')}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left"
            >
              📚 Programme
            </button>
            <button
              onClick={() => scrollToSection('payment-guide')}
              className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-left font-extrabold"
            >
              💳 Paiement Wave / OM
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left"
            >
              ⭐ Témoignages
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left"
            >
              ❓ FAQ
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-left"
            >
              📞 Contact
            </button>
          </div>

          {mainCourse && (
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openCheckout(mainCourse);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-amber-500 text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-blue-600/30"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Acheter maintenant — 25 000 FCFA</span>
            </button>
          )}

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <button
              onClick={() => {
                setActiveTab('member-dashboard');
                setIsMobileMenuOpen(false);
              }}
              className="hover:text-white font-bold"
            >
              Mon Espace Membre
            </button>

            <button
              onClick={() => setIsAdmin(!isAdmin)}
              className="text-amber-400 font-bold flex items-center gap-1"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isAdmin ? 'Quitter Admin' : 'Mode Admin CMS'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
