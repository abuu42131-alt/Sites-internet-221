import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PaymentMethod } from '../types';
import {
  CreditCard,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Lock,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    checkoutCourse,
    closeCheckout,
    completeEnrollment,
    siteSettings,
  } = useApp();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('wave');
  const [phoneNumber, setPhoneNumber] = useState('71 115 80 42');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('123');
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isCheckoutOpen || !checkoutCourse) return null;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'PROMO2026' || promoCode.trim().toUpperCase() === 'SENEGAL221') {
      setDiscountApplied(true);
    } else {
      alert('Code promo invalide. Utilisez SENEGAL221 !');
    }
  };

  const finalPrice = discountApplied
    ? Math.round(checkoutCourse.price * 0.5)
    : checkoutCourse.price;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);

      setTimeout(() => {
        completeEnrollment(checkoutCourse.id, paymentMethod);
        setIsSuccess(false);
      }, 1800);
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border-2 border-blue-500/30 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-white my-8">
        
        {/* Close Button */}
        <button
          onClick={closeCheckout}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          /* Payment Success View */
          <div className="py-8 text-center space-y-4 animate-fadeIn">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border-2 border-emerald-500/50 shadow-2xl shadow-emerald-500/30">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h3 className="text-2xl font-black text-white">Paiement Mobile Effectué avec Succès !</h3>
            <p className="text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
              Votre inscription à la formation <span className="text-blue-400 font-bold">"{checkoutCourse.title}"</span> a été validée.
            </p>
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              ⚡ Accès immédiat débloqué dans votre espace membre !
            </div>
          </div>
        ) : (
          /* Payment Form View */
          <form onSubmit={handlePay} className="space-y-6">
            
            {/* Modal Header */}
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-wider border border-emerald-500/30">
                  Déblocage Immédiat
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-emerald-400" /> Paiement Sécurisé SSL
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                Finaliser votre inscription à la formation
              </h2>
            </div>

            {/* Course Summary Box */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-4">
              <img
                src={checkoutCourse.thumbnail}
                alt={checkoutCourse.title}
                className="w-16 h-12 rounded-xl object-cover shrink-0 border border-slate-800"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-white truncate">{checkoutCourse.title}</h4>
                <p className="text-[11px] text-slate-400">Accès illimité à vie + Groupe WhatsApp VIP</p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-base font-black text-emerald-400">
                  {finalPrice.toLocaleString()} {siteSettings.currency}
                </span>
                {discountApplied && (
                  <span className="text-[10px] font-bold text-blue-400 block">-50% appliqué</span>
                )}
              </div>
            </div>

            {/* Promo Code Box */}
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={e => setPromoCode(e.target.value)}
                placeholder="Code promo (ex: SENEGAL221)"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Appliquer
              </button>
            </div>

            {/* Payment Method Options */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 block uppercase tracking-wider">
                Sélectionnez votre moyen de paiement :
              </label>

              <div className="grid grid-cols-2 gap-2.5">
                
                {/* Wave Button */}
                {siteSettings.waveEnabled && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('wave')}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      paymentMethod === 'wave'
                        ? 'bg-cyan-500/20 border-cyan-400 text-white font-black shadow-lg shadow-cyan-500/20'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-cyan-500 text-slate-950 font-black text-sm flex items-center justify-center">
                        W
                      </div>
                      <div>
                        <span className="text-xs font-black block text-cyan-300">Wave</span>
                        <span className="text-[10px] text-slate-400">Sénégal & WA</span>
                      </div>
                    </div>
                    {paymentMethod === 'wave' && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                  </button>
                )}

                {/* Orange Money Button */}
                {siteSettings.orangeMoneyEnabled && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('orange_money')}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      paymentMethod === 'orange_money'
                        ? 'bg-orange-500/20 border-orange-400 text-white font-black shadow-lg shadow-orange-500/20'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-orange-500 text-white font-black text-sm flex items-center justify-center">
                        OM
                      </div>
                      <div>
                        <span className="text-xs font-black block text-orange-300">Orange Money</span>
                        <span className="text-[10px] text-slate-400">Validation USSD</span>
                      </div>
                    </div>
                    {paymentMethod === 'orange_money' && <CheckCircle2 className="w-4 h-4 text-orange-400" />}
                  </button>
                )}

                {/* Free Money Button */}
                {siteSettings.freeMoneyEnabled && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('free_money')}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      paymentMethod === 'free_money'
                        ? 'bg-emerald-500/20 border-emerald-400 text-white font-black shadow-lg'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Smartphone className="w-5 h-5 text-emerald-400" />
                      <span className="text-xs text-emerald-300 font-bold">Free Money</span>
                    </div>
                    {paymentMethod === 'free_money' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </button>
                )}

                {/* Credit Card / Stripe */}
                {siteSettings.stripeEnabled && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('stripe')}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      paymentMethod === 'stripe'
                        ? 'bg-blue-600/20 border-blue-400 text-white font-black'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <CreditCard className="w-5 h-5 text-blue-400" />
                      <span className="text-xs text-blue-300 font-bold">Carte Bancaire</span>
                    </div>
                    {paymentMethod === 'stripe' && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
                  </button>
                )}

              </div>
            </div>

            {/* Mobile Money Phone Input Field */}
            {(paymentMethod === 'wave' || paymentMethod === 'orange_money' || paymentMethod === 'free_money') && (
              <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                <label className="text-slate-300 font-bold block">
                  Numéro de Téléphone {paymentMethod.toUpperCase().replace('_', ' ')}
                </label>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl font-mono text-slate-400 font-bold">
                    +221
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="71 115 80 42"
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-bold text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Une notification Push / validation instantanée vous sera transmise pour confirmer le transfert de {finalPrice.toLocaleString()} FCFA.
                </p>
              </div>
            )}

            {/* Credit Card Input */}
            {paymentMethod === 'stripe' && (
              <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                <div>
                  <label className="text-slate-400 font-bold block mb-1">Numéro de Carte Bancaire</label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={e => setCardNumber(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 font-bold block mb-1">Expiration</label>
                    <input
                      type="text"
                      required
                      value={cardExpiry}
                      onChange={e => setCardExpiry(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 font-bold block mb-1">CVC / CVV</label>
                    <input
                      type="text"
                      required
                      value={cardCvc}
                      onChange={e => setCardCvc(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Pay Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-black text-sm sm:text-base shadow-2xl shadow-blue-600/40 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 border border-white/20"
            >
              {isProcessing ? (
                <span>Validation du transfert en cours...</span>
              ) : (
                <>
                  <span>Payer et Valider mon Inscription ({finalPrice.toLocaleString()} {siteSettings.currency})</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <div className="text-center text-[10px] text-slate-400 flex items-center justify-center gap-1 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Garantie Satisfait ou Remboursé 100% Sans Condition</span>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
