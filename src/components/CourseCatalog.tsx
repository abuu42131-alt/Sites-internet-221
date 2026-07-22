import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CourseCard } from './CourseCard';
import { Search, Filter, Sparkles, RefreshCw } from 'lucide-react';

export const CourseCatalog: React.FC = () => {
  const {
    courses,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
  } = useApp();

  const [selectedLevel, setSelectedLevel] = useState<string>('Tous');

  // Extract categories dynamically
  const categories = ['Tous', ...Array.from(new Set(courses.map(c => c.category)))];
  const levels = ['Tous', 'Tous niveaux', 'Débutant', 'Intermédiaire', 'Avancé'];

  // Filter courses
  const filteredCourses = courses.filter(course => {
    const matchesCategory =
      selectedCategory === 'Tous' || course.category === selectedCategory;
    const matchesLevel =
      selectedLevel === 'Tous' || course.level === selectedLevel;
    const matchesSearch =
      searchQuery.trim() === '' ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesLevel && matchesSearch;
  });

  return (
    <section className="py-12 bg-slate-950 text-white min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Catalogue Officiel</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black">Nos Formations Premium</h1>
            <p className="text-slate-400 text-sm mt-1">
              Des programmes intensifs créés par des experts pour propulser votre carrière.
            </p>
          </div>

          <div className="text-sm text-slate-400 font-medium">
            Affichage de <span className="text-blue-400 font-bold">{filteredCourses.length}</span> formation(s)
          </div>
        </div>

        {/* Filters Controls Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Level Row */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-800/80">
            {/* Search */}
            <div className="sm:col-span-8 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Rechercher par titre, compétence ou mot-clé..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Level Selector */}
            <div className="sm:col-span-4 relative">
              <Filter className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <select
                value={selectedLevel}
                onChange={e => setSelectedLevel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-8 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
              >
                {levels.map(lvl => (
                  <option key={lvl} value={lvl}>
                    Niveau : {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Courses Cards Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4 my-12">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white">Aucune formation trouvée</h3>
            <p className="text-sm text-slate-400">
              Aucun résultat ne correspond à votre recherche "{searchQuery}". Essayez de réinitialiser vos filtres.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Tous');
                setSelectedLevel('Tous');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Réinitialiser les filtres</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
