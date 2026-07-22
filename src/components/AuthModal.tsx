import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Mail, Lock, User, LogIn, UserPlus, Sparkles, CheckCircle2 } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, authMode, closeAuthModal, handleLogin, handleRegister, openAuthModal } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'login') {
      handleLogin(email, password);
    } else {
      handleRegister(name, email, password);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border-2 border-blue-500/30 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-white animate-fadeIn">
        
        {/* Close button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 font-black flex items-center justify-center mx-auto border border-blue-500/30">
            {authMode === 'login' ? <LogIn className="w-6 h-6" /> : <UserPlus className="w-6 h-6" />}
          </div>
          <h2 className="text-2xl font-black text-white">
            {authMode === 'login' ? 'Connexion à votre compte' : 'Créer un compte étudiant'}
          </h2>
          <p className="text-xs text-slate-400">
            {authMode === 'login'
              ? 'Accédez à votre espace membre et à vos cours de formation web IA.'
              : 'Rejoignez la communauté d\'étudiants d\'Aboubacar Diallo.'}
          </p>
        </div>

        {/* Tabs switcher */}
        <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => openAuthModal('login')}
            className={`flex-1 py-2.5 rounded-xl transition-colors cursor-pointer ${
              authMode === 'login'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Se Connecter
          </button>
          <button
            type="button"
            onClick={() => openAuthModal('register')}
            className={`flex-1 py-2.5 rounded-xl transition-colors cursor-pointer ${
              authMode === 'register'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            S'Inscrire
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {authMode === 'register' && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block uppercase tracking-wider">
                Nom Complet *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="Ex: Babacar Ndiaye"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block uppercase tracking-wider">
              Adresse E-mail *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                placeholder="votre.email@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block uppercase tracking-wider">
              Mot de passe *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-black text-sm shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {authMode === 'login' ? (
              <>
                <LogIn className="w-4 h-4" />
                <span>Se Connecter à l'Espace Membre</span>
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                <span>Valider mon Inscription</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center text-[11px] text-slate-400 border-t border-slate-800 pt-3">
          {authMode === 'login' ? (
            <p>
              Pas encore inscrit ?{' '}
              <button
                type="button"
                onClick={() => openAuthModal('register')}
                className="text-blue-400 font-bold hover:underline"
              >
                Créer un compte ici
              </button>
            </p>
          ) : (
            <p>
              Déjà un compte ?{' '}
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="text-blue-400 font-bold hover:underline"
              >
                Se connecter
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
