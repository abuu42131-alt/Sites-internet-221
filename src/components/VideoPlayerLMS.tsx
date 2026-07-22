import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Maximize,
  Volume2,
  VolumeX,
  CheckCircle,
  FileText,
  MessageSquare,
  Send,
  BookOpen,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Download,
  Settings,
  Sparkles,
  Award,
} from 'lucide-react';
import { Chapter } from '../types';

export const VideoPlayerLMS: React.FC = () => {
  const {
    selectedCourse,
    activeChapterId,
    setActiveChapterId,
    currentUser,
    markChapterCompleted,
    setActiveTab,
  } = useApp();

  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Player controls state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Tabs below video
  const [activeTab, setActiveTabTab] = useState<'resources' | 'qna' | 'overview'>('resources');

  // Sidebar accordion
  const [expandedModuleIds, setExpandedModuleIds] = useState<string[]>(
    selectedCourse ? selectedCourse.modules.map(m => m.id) : []
  );

  // Q&A Comments
  const [comments, setComments] = useState<{ id: string; author: string; avatar: string; text: string; date: string }[]>([
    {
      id: '1',
      author: 'David K.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      text: 'Explication extrêmement claire ! Est-ce qu\'on aura un fichier de modèle complémentaire pour le chapitre suivant ?',
      date: 'Hier à 14:20',
    },
  ]);
  const [newCommentText, setNewCommentText] = useState('');

  // Find all chapters in flat array for next/prev logic
  const allChapters: { chapter: Chapter; moduleId: string; moduleTitle: string }[] = [];
  selectedCourse?.modules.forEach(m => {
    m.chapters.forEach(c => {
      allChapters.push({ chapter: c, moduleId: m.id, moduleTitle: m.title });
    });
  });

  const currentChapterObj =
    allChapters.find(item => item.chapter.id === activeChapterId) || allChapters[0];

  const currentChapter = currentChapterObj?.chapter;
  const currentIndex = allChapters.findIndex(item => item.chapter.id === activeChapterId);

  const prevChapter = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

  // Video handlers
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      setIsMuted(val === 0);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !isMuted;
      setIsMuted(newMuted);
      videoRef.current.muted = newMuted;
    }
  };

  const changeSpeed = (speed: number) => {
    setPlaybackRate(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const toggleFullscreen = () => {
    const playerContainer = document.getElementById('lms-video-container');
    if (playerContainer) {
      if (!document.fullscreenElement) {
        playerContainer.requestFullscreen().catch(err => console.error(err));
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    setComments([
      ...comments,
      {
        id: Date.now().toString(),
        author: currentUser.name,
        avatar: currentUser.avatar,
        text: newCommentText.trim(),
        date: 'À l\'instant',
      },
    ]);
    setNewCommentText('');
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!selectedCourse || !currentChapter) {
    return (
      <div className="py-20 text-center text-slate-400">
        <p>Aucun cours ou chapitre disponible.</p>
        <button
          onClick={() => setActiveTab('catalog')}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold"
        >
          Retour au catalogue
        </button>
      </div>
    );
  }

  // Calculate course completion progress
  const completedCount = allChapters.filter(item =>
    currentUser.completedChapterIds.includes(item.chapter.id)
  ).length;

  const progressPercent = Math.round((completedCount / (allChapters.length || 1)) * 100);

  const isCurrentChapterCompleted = currentUser.completedChapterIds.includes(currentChapter.id);

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      
      {/* LMS Top Header Bar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('course-detail')}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Retour à la présentation"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <span className="text-[10px] uppercase font-bold text-blue-400 block tracking-wider">
              Espace de visionnage HD
            </span>
            <h2 className="text-sm sm:text-base font-bold text-white line-clamp-1">
              {selectedCourse.title}
            </h2>
          </div>
        </div>

        {/* Course Progress Ring / Bar */}
        <div className="hidden sm:flex items-center gap-4 text-xs font-semibold">
          <div className="text-right">
            <span className="text-slate-400 block text-[10px]">Progression Générale</span>
            <span className="text-emerald-400 font-black">{progressPercent}% terminé</span>
          </div>
          <div className="w-28 h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Grid: Video Player on Left, Playlist Sidebar on Right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Custom HD Video Player & Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Custom Interactive Video Container */}
            <div
              id="lms-video-container"
              className="relative aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-slate-800 group"
            >
              <video
                ref={videoRef}
                src={currentChapter.videoUrl}
                onTimeUpdate={handleTimeUpdate}
                onEnded={() => {
                  setIsPlaying(false);
                  markChapterCompleted(currentChapter.id);
                  if (nextChapter) {
                    setActiveChapterId(nextChapter.chapter.id);
                  }
                }}
                className="w-full h-full object-contain cursor-pointer"
                onClick={togglePlay}
              />

              {/* Center Play overlay icon when paused */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30 pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-2xl">
                    <Play className="w-8 h-8 ml-1" />
                  </div>
                </div>
              )}

              {/* Video Controls Overlay */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-4 transition-opacity opacity-100 sm:opacity-0 group-hover:opacity-100 space-y-2">
                
                {/* Progress Bar */}
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-slate-700 accent-blue-500 rounded-lg cursor-pointer"
                />

                <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-200">
                  <div className="flex items-center gap-3">
                    <button onClick={togglePlay} className="hover:text-blue-400 transition-colors">
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>

                    {/* Prev / Next buttons */}
                    <button
                      disabled={!prevChapter}
                      onClick={() => prevChapter && setActiveChapterId(prevChapter.chapter.id)}
                      className="hover:text-blue-400 disabled:opacity-40 transition-colors"
                      title="Vidéo précédente"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>

                    <button
                      disabled={!nextChapter}
                      onClick={() => nextChapter && setActiveChapterId(nextChapter.chapter.id)}
                      className="hover:text-blue-400 disabled:opacity-40 transition-colors"
                      title="Vidéo suivante"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>

                    {/* Time display */}
                    <span className="text-slate-400 font-mono text-[11px]">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Volume */}
                    <div className="hidden sm:flex items-center gap-2">
                      <button onClick={toggleMute} className="hover:text-blue-400">
                        {isMuted || volume === 0 ? (
                          <VolumeX className="w-4 h-4 text-rose-400" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-16 h-1 bg-slate-700 accent-blue-500 rounded cursor-pointer"
                      />
                    </div>

                    {/* Playback speed selector */}
                    <select
                      value={playbackRate}
                      onChange={e => changeSpeed(parseFloat(e.target.value))}
                      className="bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-[11px] text-slate-200"
                    >
                      <option value="0.75">0.75x</option>
                      <option value="1">1.0x</option>
                      <option value="1.25">1.25x</option>
                      <option value="1.5">1.5x</option>
                      <option value="2">2.0x</option>
                    </select>

                    <button onClick={toggleFullscreen} className="hover:text-blue-400">
                      <Maximize className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Video Info Title & Mark Complete Button */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-blue-400 block">
                  {currentChapterObj.moduleTitle}
                </span>
                <h1 className="text-lg sm:text-xl font-bold text-white mt-1">
                  {currentChapter.title}
                </h1>
                <p className="text-xs text-slate-400 mt-1">{currentChapter.description}</p>
              </div>

              <button
                onClick={() => markChapterCompleted(currentChapter.id)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shrink-0 cursor-pointer ${
                  isCurrentChapterCompleted
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                <span>
                  {isCurrentChapterCompleted ? 'Leçon Terminée ✓' : 'Marquer comme terminé'}
                </span>
              </button>
            </div>

            {/* Course Completed 100% Celebration & Review Prompt Banner */}
            {progressPercent === 100 && (
              <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-indigo-600/20 to-blue-600/20 border border-amber-500/40 space-y-3 shadow-xl animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1 border border-amber-500/30">
                      <Sparkles className="w-3 h-3" /> Félicitations ! Formation terminée
                    </span>
                    <h3 className="text-base font-black text-white">
                      Vous avez complété 100% de la formation !
                    </h3>
                    <p className="text-xs text-slate-300">
                      Votre avis est précieux. Partagez votre expérience et attribuez une note pour aider la communauté.
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab('course-detail')}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all shadow-lg shadow-amber-500/20 cursor-pointer shrink-0 flex items-center gap-2"
                  >
                    <Award className="w-4 h-4" />
                    <span>Laisser un avis certifié ★</span>
                  </button>
                </div>
              </div>
            )}

            {/* Tabs under video: Ressources, Questions / Discussion */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="flex items-center gap-6 border-b border-slate-800 pb-3 text-sm font-bold">
                <button
                  onClick={() => setActiveTabTab('resources')}
                  className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'resources'
                      ? 'border-blue-500 text-blue-400'
                      : 'border-transparent text-slate-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Ressources PDF ({currentChapter.resources?.length || 0})</span>
                </button>

                <button
                  onClick={() => setActiveTabTab('qna')}
                  className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'qna'
                      ? 'border-blue-500 text-blue-400'
                      : 'border-transparent text-slate-400 hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Questions & Réponses ({comments.length})</span>
                </button>
              </div>

              {/* Tab 1: Downloadable PDF Resources */}
              {activeTab === 'resources' && (
                <div className="space-y-3">
                  {currentChapter.resources && currentChapter.resources.length > 0 ? (
                    currentChapter.resources.map((res, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white">{res.name}</h4>
                            <span className="text-xs text-slate-500">{res.size} • Fichier PDF</span>
                          </div>
                        </div>

                        <a
                          href={res.url}
                          download
                          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Télécharger</span>
                        </a>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-slate-500 py-4 text-center">
                      Aucune ressource supplémentaire spécifique à cette leçon.
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Q&A / Comments */}
              {activeTab === 'qna' && (
                <div className="space-y-6">
                  {/* Add comment form */}
                  <form onSubmit={handleAddComment} className="flex gap-3">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-8 h-8 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 space-y-2">
                      <textarea
                        rows={2}
                        value={newCommentText}
                        onChange={e => setNewCommentText(e.target.value)}
                        placeholder="Posez votre question sur ce chapitre..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 float-right cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Publier</span>
                      </button>
                    </div>
                  </form>

                  {/* Comments list */}
                  <div className="space-y-3 pt-2">
                    {comments.map(c => (
                      <div key={c.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img
                              src={c.avatar}
                              alt={c.author}
                              className="w-6 h-6 rounded-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <span className="text-xs font-bold text-white">{c.author}</span>
                          </div>
                          <span className="text-[10px] text-slate-500">{c.date}</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed pl-8">{c.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* Right Column: Playlist Modules & Chapters Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 sticky top-24 max-h-[85vh] flex flex-col">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  <span>Contenu de la formation</span>
                </h3>
                <span className="text-xs text-slate-400">
                  {completedCount}/{allChapters.length} faits
                </span>
              </div>

              {/* Accordion modules list */}
              <div className="overflow-y-auto space-y-2 pr-1 flex-1 divide-y divide-slate-800/40">
                {selectedCourse.modules.map((m, mIdx) => {
                  const isExpanded = expandedModuleIds.includes(m.id);
                  return (
                    <div key={m.id} className="pt-2">
                      <button
                        onClick={() =>
                          setExpandedModuleIds(prev =>
                            prev.includes(m.id)
                              ? prev.filter(id => id !== m.id)
                              : [...prev, m.id]
                          )
                        }
                        className="w-full flex items-center justify-between p-2 rounded-lg text-left hover:bg-slate-800/50 text-xs font-bold text-slate-200"
                      >
                        <span className="line-clamp-1">
                          M{mIdx + 1}: {m.title}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="mt-1 space-y-1 pl-2">
                          {m.chapters.map(ch => {
                            const isCurrent = ch.id === activeChapterId;
                            const isCompleted = currentUser.completedChapterIds.includes(ch.id);

                            return (
                              <button
                                key={ch.id}
                                onClick={() => setActiveChapterId(ch.id)}
                                className={`w-full p-2.5 rounded-xl text-left text-xs flex items-center justify-between gap-2 transition-all cursor-pointer ${
                                  isCurrent
                                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                                    : 'bg-slate-950 hover:bg-slate-800 text-slate-300'
                                }`}
                              >
                                <div className="flex items-center gap-2 truncate">
                                  {isCompleted ? (
                                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                                  ) : (
                                    <Play className="w-3.5 h-3.5 shrink-0 opacity-70" />
                                  )}
                                  <span className="truncate">{ch.title}</span>
                                </div>
                                <span className="text-[10px] opacity-70 shrink-0">{ch.duration}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
