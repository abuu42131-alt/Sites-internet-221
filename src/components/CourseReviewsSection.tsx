import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Star,
  CheckCircle2,
  Lock,
  MessageSquarePlus,
  Sparkles,
  ShieldCheck,
  Send,
  AlertCircle,
  ThumbsUp,
  Award,
} from 'lucide-react';

interface CourseReviewsSectionProps {
  courseId: string;
}

export const CourseReviewsSection: React.FC<CourseReviewsSectionProps> = ({ courseId }) => {
  const {
    currentUser,
    courses,
    getCourseRatingStats,
    isCourseCompleted,
    hasUserReviewedCourse,
    addCourseReview,
    openCheckout,
    startCourseLMS,
    markAllChaptersCompleted,
  } = useApp();

  const course = courses.find(c => c.id === courseId);
  const stats = getCourseRatingStats(courseId);

  const isEnrolled = currentUser.enrolledCourseIds.includes(courseId);
  const completed = isCourseCompleted(courseId);
  const alreadyReviewed = hasUserReviewedCourse(courseId);

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRating, setSelectedRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [commentText, setCommentText] = useState('');
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [successMessage, setSuccessMessage] = useState(false);

  if (!course) return null;

  // Calculate total chapter counts
  const totalChapters = course.modules.reduce((acc, m) => acc + m.chapters.length, 0);
  const completedChaptersCount = course.modules.reduce((acc, m) => {
    return acc + m.chapters.filter(ch => currentUser.completedChapterIds.includes(ch.id)).length;
  }, 0);

  const ratingLabels: { [key: number]: string } = {
    1: 'Décevant (1/5)',
    2: 'Moyen (2/5)',
    3: 'Bon (3/5)',
    4: 'Très Bon (4/5)',
    5: 'Excellent ! (5/5)',
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) {
      alert('Veuillez rédiger un commentaire avant de soumettre.');
      return;
    }

    addCourseReview({
      courseId,
      rating: selectedRating,
      comment: commentText.trim(),
    });

    setCommentText('');
    setIsFormOpen(false);
    setSuccessMessage(true);
    setTimeout(() => setSuccessMessage(false), 4000);
  };

  // Filtered reviews list
  let filteredReviews = stats.reviewsList;
  if (filterRating !== 'all') {
    filteredReviews = filteredReviews.filter(r => r.rating === filterRating);
  }

  return (
    <div className="space-y-10 pt-6">
      
      {/* Section Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Avis Vérifiés des Étudiants</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Notes & Retours d'Expérience ({stats.count})
          </h2>
        </div>

        {/* Action Button for User */}
        {isEnrolled && completed && !alreadyReviewed && (
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>{isFormOpen ? 'Fermer le formulaire' : 'Rédiger un avis certifié'}</span>
          </button>
        )}
      </div>

      {/* Success Notification Banner */}
      {successMessage && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-bold flex items-center gap-3 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
          <span>Merci ! Votre avis a été publié avec succès. La note moyenne a été mise à jour.</span>
        </div>
      )}

      {/* 1. Global Rating Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8">
        
        {/* Rating Score Card (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col justify-center items-center text-center p-6 bg-slate-950/80 rounded-2xl border border-slate-800/80 space-y-3">
          <div className="text-5xl font-black text-white tracking-tight">
            {stats.average.toFixed(1)}
            <span className="text-2xl text-slate-500 font-normal"> / 5</span>
          </div>

          {/* Stars */}
          <div className="flex items-center gap-1.5 text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => {
              const starVal = i + 1;
              const isFull = starVal <= Math.floor(stats.average);
              const isHalf = !isFull && starVal <= Math.ceil(stats.average) && stats.average % 1 >= 0.3;
              return (
                <Star
                  key={i}
                  className={`w-6 h-6 ${
                    isFull
                      ? 'fill-amber-400 text-amber-400'
                      : isHalf
                      ? 'fill-amber-400/50 text-amber-400'
                      : 'text-slate-700'
                  }`}
                />
              );
            })}
          </div>

          <p className="text-xs text-slate-400 font-medium">
            Basé sur <span className="text-white font-bold">{stats.count} avis</span> d'élèves ayant suivi cette formation.
          </p>

          <div className="pt-2 text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> Avis 100% vérifiés sur la plateforme
          </div>
        </div>

        {/* Rating Breakdown Bars (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-2.5 px-2">
          {[5, 4, 3, 2, 1].map(stars => {
            const countForStar = stats.ratingDistribution[stars] || 0;
            const pct = stats.count > 0 ? Math.round((countForStar / stats.count) * 100) : 0;

            return (
              <div
                key={stars}
                onClick={() => setFilterRating(filterRating === stars ? 'all' : stars)}
                className={`flex items-center gap-3 text-xs cursor-pointer group p-1 rounded-lg transition-colors ${
                  filterRating === stars ? 'bg-blue-600/10 text-white' : 'hover:bg-slate-850'
                }`}
              >
                <div className="flex items-center gap-1 w-14 shrink-0 font-bold text-slate-300">
                  <span>{stars}</span>
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                </div>

                <div className="flex-1 h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="w-12 text-right text-slate-400 text-[11px] font-mono shrink-0">
                  {pct}%
                </div>
              </div>
            );
          })}
        </div>

        {/* Eligibility Status Box (3 Cols) */}
        <div className="lg:col-span-3 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-3">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Award className="w-4 h-4 text-blue-400" />
            <span>Votre Statut Avis</span>
          </h4>

          {!isEnrolled ? (
            /* Case 1: Not Enrolled */
            <div className="space-y-3 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-400">
                <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                <span>Avis réservé aux élèves inscrits ayant terminé ce cours.</span>
              </div>
              <button
                onClick={() => openCheckout(course)}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                S'inscrire à la formation
              </button>
            </div>
          ) : !completed ? (
            /* Case 2: Enrolled but incomplete */
            <div className="space-y-3 text-xs">
              <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300 space-y-1">
                <span className="font-bold block">📖 En cours de suivi</span>
                <span className="text-[11px] text-slate-300 block">
                  Progression : {completedChaptersCount}/{totalChapters} leçons faites.
                </span>
              </div>

              <p className="text-[11px] text-slate-400">
                Complétez 100% des leçons pour débloquer votre avis certifié.
              </p>

              <div className="space-y-2">
                <button
                  onClick={() => startCourseLMS(courseId)}
                  className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  Continuer le cours
                </button>

                <button
                  onClick={() => markAllChaptersCompleted(courseId)}
                  className="w-full py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold transition-colors cursor-pointer text-center"
                  title="Permet de débloquer la possibilité de laisser un avis immédiatement pour vos tests"
                >
                  ⚡ Marquer tout comme terminé (Test)
                </button>
              </div>
            </div>
          ) : alreadyReviewed ? (
            /* Case 3: Completed & Already Reviewed */
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs space-y-1">
              <span className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Avis déjà transmis !
              </span>
              <p className="text-[11px] text-slate-300">
                Merci d'avoir partagé votre expérience avec la communauté.
              </p>
            </div>
          ) : (
            /* Case 4: Eligible to Review */
            <div className="space-y-3 text-xs">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Formation complétée !
              </div>
              <button
                onClick={() => setIsFormOpen(true)}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Laisser mon avis
              </button>
            </div>
          )}
        </div>

      </div>

      {/* 2. Interactive Review Submission Form */}
      {isFormOpen && isEnrolled && completed && !alreadyReviewed && (
        <form
          onSubmit={handleSubmitReview}
          className="bg-slate-900 border-2 border-blue-500/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative animate-fadeIn"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <MessageSquarePlus className="w-5 h-5 text-blue-400" />
                <span>Rédiger votre avis sur la formation</span>
              </h3>
              <p className="text-xs text-slate-400">
                En tant qu'étudiant diplômé de ce cours, votre avis aide les futurs membres à faire leur choix.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="text-slate-400 hover:text-white text-xs font-bold"
            >
              Fermer
            </button>
          </div>

          {/* Star Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Quelle note donnez-vous à ce cours ? *
            </label>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(star => {
                  const active = (hoverRating || selectedRating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setSelectedRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 transition-transform hover:scale-125 cursor-pointer focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          active
                            ? 'fill-amber-400 text-amber-400 shadow-amber-500/50'
                            : 'text-slate-700'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <span className="text-sm font-bold text-amber-400 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20">
                {ratingLabels[hoverRating || selectedRating]}
              </span>
            </div>
          </div>

          {/* Comment Textarea */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Votre commentaire écrit *
            </label>
            <textarea
              required
              rows={4}
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder="Exemple : Formation d'une grande qualité ! Les cas pratiques sur les automatisations m'ont permis de décrocher mon premier contrat. La pédagogie du formateur est très claire et vivante..."
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer"
            >
              Annuler
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs shadow-xl shadow-blue-600/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Publier mon avis officiel</span>
            </button>
          </div>
        </form>
      )}

      {/* 3. Filter Controls & Reviews List */}
      <div className="space-y-6">
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-3 text-xs">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setFilterRating('all')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                filterRating === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Tous les avis ({stats.reviewsList.length})
            </button>

            {[5, 4, 3, 2, 1].map(stars => (
              <button
                key={stars}
                onClick={() => setFilterRating(stars)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  filterRating === stars
                    ? 'bg-amber-500 text-slate-950 font-black'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span>{stars}</span>
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>({stats.ratingDistribution[stars] || 0})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Reviews Grid List */}
        {filteredReviews.length > 0 ? (
          <div className="space-y-4">
            {filteredReviews.map(review => (
              <div
                key={review.id}
                className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-5 sm:p-6 space-y-4 hover:border-slate-700 transition-all shadow-lg"
              >
                {/* Header: User Info & Rating */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.userAvatar}
                      alt={review.userName}
                      className="w-10 h-10 rounded-full object-cover border border-blue-500/30 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{review.userName}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Élève Certifié
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        Avis posté le {review.createdAt}
                      </span>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-400 bg-slate-950 px-3 py-1 rounded-xl border border-slate-800 shrink-0 self-start sm:self-auto">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rating ? 'fill-amber-400' : 'text-slate-700'
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-white ml-1.5">
                      {review.rating}/5
                    </span>
                  </div>
                </div>

                {/* Comment Body */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-1">
                  "{review.comment}"
                </p>

                {/* Footer Helpful button */}
                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                  <button
                    onClick={() => alert('Merci pour votre vote !')}
                    className="hover:text-blue-400 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Avis utile</span>
                  </button>
                  <span className="text-slate-500">Expérience de suivi vérifiée</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center space-y-3">
            <AlertCircle className="w-10 h-10 text-slate-600 mx-auto" />
            <h4 className="text-base font-bold text-white">Aucun avis correspondant</h4>
            <p className="text-xs text-slate-400">
              Aucun avis n'a encore été publié avec ce filtre de note.
            </p>
          </div>
        )}

      </div>

    </div>
  );
};
