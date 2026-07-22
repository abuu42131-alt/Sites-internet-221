import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Course, CourseModule, Chapter } from '../types';
import {
  LayoutDashboard,
  PlusCircle,
  Edit,
  Trash2,
  Video,
  FileText,
  Users,
  DollarSign,
  Settings,
  Save,
  Check,
  FolderPlus,
  BookOpen,
  Image as ImageIcon,
  Sparkles,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    courses,
    addCourse,
    updateCourse,
    deleteCourse,
    siteSettings,
    updateSiteSettings,
    currentUser,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'courses' | 'videos' | 'settings' | 'users' | 'sales'>('courses');

  // New / Edit Course Modal
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  // Course Form State
  const [courseTitle, setCourseTitle] = useState('');
  const [courseShortDesc, setCourseShortDesc] = useState('');
  const [courseFullDesc, setCourseFullDesc] = useState('');
  const [courseCategory, setCourseCategory] = useState('Intelligence Artificielle');
  const [courseLevel, setCourseLevel] = useState<'Débutant' | 'Intermédiaire' | 'Avancé' | 'Tous niveaux'>('Tous niveaux');
  const [courseDuration, setCourseDuration] = useState('12 heures');
  const [coursePrice, setCoursePrice] = useState<number>(99);
  const [courseOriginalPrice, setCourseOriginalPrice] = useState<number>(199);
  const [courseThumbnail, setCourseThumbnail] = useState('https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800');
  const [courseBanner, setCourseBanner] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1600');

  // Site Settings Form State
  const [heroTitle, setHeroTitle] = useState(siteSettings.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(siteSettings.heroSubtitle);
  const [siteName, setSiteName] = useState(siteSettings.siteName);
  const [announcementBanner, setAnnouncementBanner] = useState(siteSettings.announcementBanner);
  const [savedSettingsMsg, setSavedSettingsMsg] = useState(false);

  // Video Chapter Form State for active selected course
  const [selectedCourseForVideos, setSelectedCourseForVideos] = useState<Course>(courses[0]);
  const [newModuleTitle, setNewModuleTitle] = useState('');
  const [newChapterTitle, setNewChapterTitle] = useState('');
  const [newChapterDuration, setNewChapterDuration] = useState('15:00');
  const [newChapterVideoUrl, setNewChapterVideoUrl] = useState('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');

  const openAddCourseModal = () => {
    setEditingCourse(null);
    setCourseTitle('');
    setCourseShortDesc('');
    setCourseFullDesc('');
    setCourseCategory('Intelligence Artificielle');
    setCourseLevel('Tous niveaux');
    setCourseDuration('12 heures');
    setCoursePrice(99);
    setCourseOriginalPrice(199);
    setCourseThumbnail('https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800');
    setCourseBanner('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1600');
    setIsCourseModalOpen(true);
  };

  const openEditCourseModal = (c: Course) => {
    setEditingCourse(c);
    setCourseTitle(c.title);
    setCourseShortDesc(c.shortDescription);
    setCourseFullDesc(c.fullDescription);
    setCourseCategory(c.category);
    setCourseLevel(c.level);
    setCourseDuration(c.duration);
    setCoursePrice(c.price);
    setCourseOriginalPrice(c.originalPrice);
    setCourseThumbnail(c.thumbnail);
    setCourseBanner(c.bannerImage);
    setIsCourseModalOpen(true);
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle.trim()) return;

    if (editingCourse) {
      // Update
      const updated: Course = {
        ...editingCourse,
        title: courseTitle,
        shortDescription: courseShortDesc,
        fullDescription: courseFullDesc,
        category: courseCategory,
        level: courseLevel,
        duration: courseDuration,
        price: coursePrice,
        originalPrice: courseOriginalPrice,
        thumbnail: courseThumbnail,
        bannerImage: courseBanner,
      };
      updateCourse(updated);
    } else {
      // Create new
      const newC: Course = {
        id: 'c-' + Date.now(),
        title: courseTitle,
        slug: courseTitle.toLowerCase().replace(/ /g, '-'),
        shortDescription: courseShortDesc,
        fullDescription: courseFullDesc,
        category: courseCategory,
        level: courseLevel,
        duration: courseDuration,
        modulesCount: 1,
        lessonsCount: 1,
        price: coursePrice,
        originalPrice: courseOriginalPrice,
        rating: 5.0,
        reviewsCount: 1,
        thumbnail: courseThumbnail,
        bannerImage: courseBanner,
        instructor: {
          name: currentUser.name || 'Formateur Admin',
          role: 'Expert & Formateur',
          avatar: currentUser.avatar,
          bio: 'Formateur certifié sur la plateforme.',
        },
        whatYouWillLearn: [
          'Maîtriser les compétences clés du programme',
          'Réaliser des projets pratiques étape par étape',
        ],
        prerequisites: ['Aucun prérequis requis'],
        modules: [
          {
            id: 'm-' + Date.now(),
            title: 'Module 1 : Introduction & Prise en main',
            chapters: [
              {
                id: 'ch-' + Date.now(),
                title: '1. Bienvenue dans la formation',
                duration: '10:00',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                description: 'Présentation générale des objectifs.',
              },
            ],
          },
        ],
      };
      addCourse(newC);
    }
    setIsCourseModalOpen(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      heroTitle,
      heroSubtitle,
      siteName,
      announcementBanner,
    });
    setSavedSettingsMsg(true);
    setTimeout(() => setSavedSettingsMsg(false), 3000);
  };

  const handleAddModule = () => {
    if (!newModuleTitle.trim() || !selectedCourseForVideos) return;
    const newModule: CourseModule = {
      id: 'mod-' + Date.now(),
      title: newModuleTitle,
      chapters: [],
    };
    const updated = {
      ...selectedCourseForVideos,
      modules: [...selectedCourseForVideos.modules, newModule],
      modulesCount: selectedCourseForVideos.modules.length + 1,
    };
    updateCourse(updated);
    setSelectedCourseForVideos(updated);
    setNewModuleTitle('');
  };

  const handleAddChapterToModule = (moduleId: string) => {
    if (!newChapterTitle.trim() || !selectedCourseForVideos) return;
    const newCh: Chapter = {
      id: 'chap-' + Date.now(),
      title: newChapterTitle,
      duration: newChapterDuration,
      videoUrl: newChapterVideoUrl,
    };

    const updatedModules = selectedCourseForVideos.modules.map(m => {
      if (m.id === moduleId) {
        return { ...m, chapters: [...m.chapters, newCh] };
      }
      return m;
    });

    const totalLessons = updatedModules.reduce((sum, m) => sum + m.chapters.length, 0);

    const updated = {
      ...selectedCourseForVideos,
      modules: updatedModules,
      lessonsCount: totalLessons,
    };
    updateCourse(updated);
    setSelectedCourseForVideos(updated);
    setNewChapterTitle('');
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin CMS Banner */}
        <div className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-950 border border-amber-500/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-black uppercase">
                CMS Administrateur
              </span>
              <span className="text-xs text-slate-400">Sans code requis</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">Tableau de Bord de Gestion</h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Gérez facilement vos formations, vidéos, tarifs, visuels, textes et utilisateurs.
            </p>
          </div>

          <button
            onClick={openAddCourseModal}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition-all cursor-pointer flex items-center gap-2 shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Ajouter une Formation</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-slate-800 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-bold">
          <button
            onClick={() => setActiveTab('courses')}
            className={`pb-3 border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'courses'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Formations & Tarifs ({courses.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('videos')}
            className={`pb-3 border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'videos'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Vidéos & Chapitres</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`pb-3 border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'settings'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Textes & Style du Site</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`pb-3 border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'users'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Utilisateurs & Accès</span>
          </button>

          <button
            onClick={() => setActiveTab('sales')}
            className={`pb-3 border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'sales'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Statistiques & Ventes</span>
          </button>
        </div>

        {/* Tab 1: Formations & Tarifs */}
        {activeTab === 'courses' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map(c => (
                <div
                  key={c.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 hover:border-slate-700 transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950">
                      <img
                        src={c.thumbnail}
                        alt={c.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-xs font-bold text-blue-400">
                        {c.category}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white line-clamp-1">{c.title}</h3>

                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Prix actuel :</span>
                      <span className="font-extrabold text-emerald-400 text-sm">
                        {c.price} {siteSettings.currency}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Modules / Leçons :</span>
                      <span className="font-bold text-white">
                        {c.modulesCount} modules • {c.lessonsCount} leçons
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                    <button
                      onClick={() => openEditCourseModal(c)}
                      className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5 text-blue-400" />
                      <span>Modifier</span>
                    </button>

                    <button
                      onClick={() => {
                        if (confirm(`Voulez-vous vraiment supprimer "${c.title}" ?`)) {
                          deleteCourse(c.id);
                        }
                      }}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-bold transition-colors cursor-pointer"
                      title="Supprimer la formation"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Vidéos & Chapitres */}
        {activeTab === 'videos' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Gestion du Contenu Vidéo</h3>
                <p className="text-xs text-slate-400">Sélectionnez une formation pour ajouter ou organiser ses modules et vidéos.</p>
              </div>

              {/* Select Course */}
              <select
                value={selectedCourseForVideos?.id}
                onChange={e => {
                  const target = courses.find(c => c.id === e.target.value);
                  if (target) setSelectedCourseForVideos(target);
                }}
                className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-xs font-bold text-white focus:outline-none"
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            {selectedCourseForVideos && (
              <div className="space-y-6">
                
                {/* Add Module Box */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    + Ajouter un nouveau module
                  </h4>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newModuleTitle}
                      onChange={e => setNewModuleTitle(e.target.value)}
                      placeholder="Titre du module (ex: Module 3 : Optimisation & Scalabilité)..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                    <button
                      onClick={handleAddModule}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
                    >
                      Ajouter Module
                    </button>
                  </div>
                </div>

                {/* Modules list & chapters */}
                <div className="space-y-4">
                  {selectedCourseForVideos.modules.map(mod => (
                    <div key={mod.id} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <h4 className="text-sm font-bold text-white">{mod.title}</h4>
                        <span className="text-xs text-slate-400">{mod.chapters.length} leçons</span>
                      </div>

                      <div className="space-y-2">
                        {mod.chapters.map(ch => (
                          <div
                            key={ch.id}
                            className="p-3 rounded-xl bg-slate-900 border border-slate-850 flex items-center justify-between text-xs text-slate-300"
                          >
                            <div className="flex items-center gap-2">
                              <Video className="w-4 h-4 text-blue-400 shrink-0" />
                              <span className="font-semibold text-white">{ch.title}</span>
                            </div>
                            <span className="text-slate-500">{ch.duration}</span>
                          </div>
                        ))}
                      </div>

                      {/* Add chapter inline form */}
                      <div className="pt-2 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <input
                          type="text"
                          value={newChapterTitle}
                          onChange={e => setNewChapterTitle(e.target.value)}
                          placeholder="Titre de la nouvelle leçon vidéo..."
                          className="sm:col-span-6 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={newChapterDuration}
                          onChange={e => setNewChapterDuration(e.target.value)}
                          placeholder="Durée (ex: 15:00)"
                          className="sm:col-span-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={newChapterVideoUrl}
                          onChange={e => setNewChapterVideoUrl(e.target.value)}
                          placeholder="URL Vidéo MP4 / Stream"
                          className="sm:col-span-4 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                        />
                        <button
                          onClick={() => handleAddChapterToModule(mod.id)}
                          className="sm:col-span-12 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg mt-1 cursor-pointer"
                        >
                          + Ajouter cette leçon au module
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>
        )}

        {/* Tab 3: Textes & Style du Site */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Personnalisation Générale du Site</h3>
                <p className="text-xs text-slate-400">Modifiez les titres, sous-titres et bannières sans toucher à une ligne de code.</p>
              </div>

              {savedSettingsMsg && (
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-lg flex items-center gap-1">
                  <Check className="w-4 h-4" /> Modifications enregistrées !
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Nom du Site / Logo</label>
                <input
                  type="text"
                  value={siteName}
                  onChange={e => setSiteName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Bannière Promo Annonce</label>
                <input
                  type="text"
                  value={announcementBanner}
                  onChange={e => setAnnouncementBanner(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-300">Grand Titre Hero (Accueil)</label>
                <input
                  type="text"
                  value={heroTitle}
                  onChange={e => setHeroTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-300">Sous-Titre Hero (Accueil)</label>
                <textarea
                  rows={3}
                  value={heroSubtitle}
                  onChange={e => setHeroSubtitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer la personnalisation</span>
            </button>
          </form>
        )}

        {/* Tab 4: Utilisateurs & Accès */}
        {activeTab === 'users' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Gestion des Élèves & Membres</h3>
            <div className="divide-y divide-slate-800">
              <div className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="font-bold text-white block">{currentUser.name}</span>
                    <span className="text-slate-400">{currentUser.email}</span>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30">
                  Rôle : Administrateur / Élève
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Statistiques & Ventes */}
        {activeTab === 'sales' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
              <span className="text-xs text-slate-400 uppercase font-bold">Chiffre d'Affaires Cumulé</span>
              <div className="text-3xl font-black text-emerald-400">14 280 {siteSettings.currency}</div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
              <span className="text-xs text-slate-400 uppercase font-bold">Ventes Totales</span>
              <div className="text-3xl font-black text-blue-400">142 inscriptions</div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
              <span className="text-xs text-slate-400 uppercase font-bold">Taux de Complétion</span>
              <div className="text-3xl font-black text-cyan-400">78.4%</div>
            </div>
          </div>
        )}

      </div>

      {/* Add / Edit Course Modal */}
      {isCourseModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveCourse}
            className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl relative"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">
                {editingCourse ? 'Modifier la Formation' : 'Créer une Nouvelle Formation'}
              </h3>
              <button
                type="button"
                onClick={() => setIsCourseModalOpen(false)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">Titre de la formation</label>
                <input
                  type="text"
                  required
                  value={courseTitle}
                  onChange={e => setCourseTitle(e.target.value)}
                  placeholder="Ex: Masterclass Intelligence Artificielle Pro 2026"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Catégorie</label>
                  <input
                    type="text"
                    required
                    value={courseCategory}
                    onChange={e => setCourseCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-300 block mb-1">Niveau</label>
                  <select
                    value={courseLevel}
                    onChange={e => setCourseLevel(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white"
                  >
                    <option value="Tous niveaux">Tous niveaux</option>
                    <option value="Débutant">Débutant</option>
                    <option value="Intermédiaire">Intermédiaire</option>
                    <option value="Avancé">Avancé</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Prix ({siteSettings.currency})</label>
                  <input
                    type="number"
                    required
                    value={coursePrice}
                    onChange={e => setCoursePrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-300 block mb-1">Prix Barriéré ({siteSettings.currency})</label>
                  <input
                    type="number"
                    required
                    value={courseOriginalPrice}
                    onChange={e => setCourseOriginalPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-300 block mb-1">Durée (ex: 14h 30min)</label>
                  <input
                    type="text"
                    required
                    value={courseDuration}
                    onChange={e => setCourseDuration(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Description courte (2 phrases)</label>
                <textarea
                  rows={2}
                  required
                  value={courseShortDesc}
                  onChange={e => setCourseShortDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Description complète</label>
                <textarea
                  rows={4}
                  required
                  value={courseFullDesc}
                  onChange={e => setCourseFullDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">URL Image Vignette (Thumbnail)</label>
                <input
                  type="text"
                  required
                  value={courseThumbnail}
                  onChange={e => setCourseThumbnail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsCourseModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                {editingCourse ? 'Enregistrer la modification' : 'Créer la formation'}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
