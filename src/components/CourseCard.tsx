import React from 'react';
import { Course } from '../types';
import { useApp } from '../context/AppContext';
import { Star, Clock, BookOpen, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const {
    siteSettings,
    currentUser,
    navigateToCourse,
    openCheckout,
    startCourseLMS,
    getCourseRatingStats,
  } = useApp();

  const stats = getCourseRatingStats(course.id);
  const isEnrolled = currentUser.enrolledCourseIds.includes(course.id);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Course Thumbnail Container */}
        <div className="relative aspect-video overflow-hidden bg-slate-950">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900/90 backdrop-blur-md text-blue-400 font-bold text-[11px] border border-slate-700">
              {course.category}
            </span>
            {course.isBestseller && (
              <span className="px-2 py-1 rounded-md bg-amber-500 text-slate-950 font-black text-[10px] uppercase flex items-center gap-1 shadow-md">
                <Sparkles className="w-3 h-3" /> Bestseller
              </span>
            )}
            {course.isNew && (
              <span className="px-2 py-1 rounded-md bg-emerald-500 text-slate-950 font-black text-[10px] uppercase shadow-md">
                Nouveau
              </span>
            )}
          </div>

          {/* Level Badge */}
          <div className="absolute bottom-3 left-3 text-xs font-semibold text-slate-300 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800">
            {course.level}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 space-y-3">
          {/* Rating & Stats */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{stats.average.toFixed(1)}</span>
              <span className="text-slate-500 font-normal">({stats.count})</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                {course.duration}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                {course.lessonsCount} leçons
              </span>
            </div>
          </div>

          {/* Title */}
          <h3
            onClick={() => navigateToCourse(course.id)}
            className="text-lg font-bold text-white line-clamp-2 hover:text-blue-400 transition-colors cursor-pointer leading-snug"
          >
            {course.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {course.shortDescription}
          </p>

          {/* Instructor snippet */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
            <img
              src={course.instructor.avatar}
              alt={course.instructor.name}
              className="w-6 h-6 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="text-xs text-slate-400 font-medium truncate">
              {course.instructor.name}
            </span>
          </div>
        </div>
      </div>

      {/* Card Footer Price & Buttons */}
      <div className="p-5 pt-0 space-y-3">
        <div className="flex items-baseline justify-between border-t border-slate-800/80 pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">
              {course.price} {siteSettings.currency}
            </span>
            {course.originalPrice > course.price && (
              <span className="text-xs text-slate-500 line-through font-medium">
                {course.originalPrice} {siteSettings.currency}
              </span>
            )}
          </div>
          {course.originalPrice > course.price && (
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
              -
              {Math.round(
                ((course.originalPrice - course.price) / course.originalPrice) * 100
              )}
              %
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => navigateToCourse(course.id)}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer text-center"
          >
            Détails
          </button>

          {isEnrolled ? (
            <button
              onClick={() => startCourseLMS(course.id)}
              className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Visionner</span>
            </button>
          ) : (
            <button
              onClick={() => openCheckout(course)}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>Acheter</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
