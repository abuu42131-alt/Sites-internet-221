import React, { createContext, useContext, useState, useEffect } from 'react';
import { Course, Testimonial, FAQItem, SiteSettings, UserProfile, ActiveTab, PaymentMethod, CourseReview } from '../types';
import {
  INITIAL_COURSES,
  INITIAL_FAQS,
  INITIAL_SITE_SETTINGS,
  INITIAL_TESTIMONIALS,
  INITIAL_USER,
  INITIAL_COURSE_REVIEWS,
} from '../data/initialData';

interface AppContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  courses: Course[];
  selectedCourse: Course | null;
  setSelectedCourse: (course: Course | null) => void;
  activeChapterId: string | null;
  setActiveChapterId: (id: string | null) => void;
  
  // User & Access
  currentUser: UserProfile;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  isLoggedIn: boolean;
  setIsLoggedIn: (status: boolean) => void;
  isAdmin: boolean;
  setIsAdmin: (status: boolean) => void;
  
  // Auth Modal
  isAuthModalOpen: boolean;
  authMode: 'login' | 'register';
  openAuthModal: (mode?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  handleLogin: (email: string, pass: string) => void;
  handleRegister: (name: string, email: string, pass: string) => void;
  handleLogout: () => void;
  
  // Site CMS Settings
  siteSettings: SiteSettings;
  updateSiteSettings: (newSettings: Partial<SiteSettings>) => void;

  // Course Reviews & Ratings
  courseReviews: CourseReview[];
  addCourseReview: (reviewData: { courseId: string; rating: number; comment: string }) => void;
  isCourseCompleted: (courseId: string) => boolean;
  hasUserReviewedCourse: (courseId: string) => boolean;
  getCourseRatingStats: (courseId: string) => {
    average: number;
    count: number;
    reviewsList: CourseReview[];
    ratingDistribution: { [key: number]: number };
  };
  markAllChaptersCompleted: (courseId: string) => void;
  
  // Testimonials & FAQ
  testimonials: Testimonial[];
  faqs: FAQItem[];
  addTestimonial: (t: Omit<Testimonial, 'id'>) => void;
  addFAQ: (f: Omit<FAQItem, 'id'>) => void;
  deleteFAQ: (id: string) => void;
  
  // Course CRUD for Admin CMS
  addCourse: (course: Course) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (id: string) => void;
  
  // Checkout Modal State
  isCheckoutOpen: boolean;
  checkoutCourse: Course | null;
  openCheckout: (course: Course) => void;
  closeCheckout: () => void;
  completeEnrollment: (courseId: string, paymentMethod: PaymentMethod) => void;
  
  // LMS Actions
  markChapterCompleted: (chapterId: string) => void;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  
  // Quick View helper
  navigateToCourse: (courseId: string) => void;
  startCourseLMS: (courseId: string, chapterId?: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  
  // Persisted state loading
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('auralearn_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('auralearn_site_settings');
    return saved ? JSON.parse(saved) : INITIAL_SITE_SETTINGS;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('auralearn_testimonials');
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
  });

  const [faqs, setFaqs] = useState<FAQItem[]>(() => {
    const saved = localStorage.getItem('auralearn_faqs');
    return saved ? JSON.parse(saved) : INITIAL_FAQS;
  });

  const [courseReviews, setCourseReviews] = useState<CourseReview[]>(() => {
    const saved = localStorage.getItem('auralearn_course_reviews');
    return saved ? JSON.parse(saved) : INITIAL_COURSE_REVIEWS;
  });

  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('auralearn_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // Auth modal state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const openAuthModal = (mode: 'login' | 'register' = 'login') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const handleLogin = (email: string, _pass: string) => {
    setIsLoggedIn(true);
    setCurrentUser(prev => ({
      ...prev,
      email: email || prev.email,
    }));
    closeAuthModal();
  };

  const handleRegister = (name: string, email: string, _pass: string) => {
    setIsLoggedIn(true);
    setCurrentUser(prev => ({
      ...prev,
      name: name || 'Nouvel Étudiant',
      email: email || prev.email,
    }));
    closeAuthModal();
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(courses[0] || null);
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

  // Checkout modal
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutCourse, setCheckoutCourse] = useState<Course | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('auralearn_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('auralearn_site_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    localStorage.setItem('auralearn_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('auralearn_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem('auralearn_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('auralearn_course_reviews', JSON.stringify(courseReviews));
  }, [courseReviews]);

  // Review & Rating Logic
  const isCourseCompleted = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return false;
    
    // User must be enrolled first
    if (!currentUser.enrolledCourseIds.includes(courseId)) return false;

    // Check if user completed all chapters across all modules
    const allChapterIds = course.modules.flatMap(m => m.chapters.map(ch => ch.id));
    if (allChapterIds.length === 0) return true;

    const completedCount = allChapterIds.filter(chId =>
      currentUser.completedChapterIds.includes(chId)
    ).length;

    return completedCount === allChapterIds.length;
  };

  const hasUserReviewedCourse = (courseId: string) => {
    return courseReviews.some(r => r.courseId === courseId && r.userId === currentUser.id);
  };

  const getCourseRatingStats = (courseId: string) => {
    const reviewsList = courseReviews.filter(r => r.courseId === courseId);
    const count = reviewsList.length;
    if (count === 0) {
      const course = courses.find(c => c.id === courseId);
      return {
        average: course?.rating || 5.0,
        count: course?.reviewsCount || 0,
        reviewsList: [],
        ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      };
    }

    const sum = reviewsList.reduce((acc, r) => acc + r.rating, 0);
    const average = Number((sum / count).toFixed(1));

    const ratingDistribution: { [key: number]: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviewsList.forEach(r => {
      const ratingKey = Math.min(5, Math.max(1, Math.round(r.rating)));
      ratingDistribution[ratingKey] = (ratingDistribution[ratingKey] || 0) + 1;
    });

    return {
      average,
      count,
      reviewsList,
      ratingDistribution,
    };
  };

  const addCourseReview = (reviewData: { courseId: string; rating: number; comment: string }) => {
    if (!currentUser.enrolledCourseIds.includes(reviewData.courseId)) {
      alert("Erreur : Vous devez être inscrit à cette formation pour poster un avis.");
      return;
    }

    if (!isCourseCompleted(reviewData.courseId)) {
      alert("Erreur : Vous devez avoir terminé 100% des leçons de la formation avant de pouvoir publier un avis.");
      return;
    }

    const newReview: CourseReview = {
      id: 'rev-' + Date.now(),
      courseId: reviewData.courseId,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      rating: reviewData.rating,
      comment: reviewData.comment,
      createdAt: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
    };

    const updatedReviews = [newReview, ...courseReviews];
    setCourseReviews(updatedReviews);

    // Recalculate average rating & reviewsCount for that course in `courses` state
    const courseRevs = updatedReviews.filter(r => r.courseId === reviewData.courseId);
    const avg = Number((courseRevs.reduce((acc, r) => acc + r.rating, 0) / courseRevs.length).toFixed(1));

    setCourses(prevCourses =>
      prevCourses.map(c => {
        if (c.id === reviewData.courseId) {
          return {
            ...c,
            rating: avg,
            reviewsCount: courseRevs.length,
          };
        }
        return c;
      })
    );

    // Update selected course if opened
    if (selectedCourse && selectedCourse.id === reviewData.courseId) {
      setSelectedCourse({
        ...selectedCourse,
        rating: avg,
        reviewsCount: courseRevs.length,
      });
    }
  };

  const markAllChaptersCompleted = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const allChapterIds = course.modules.flatMap(m => m.chapters.map(ch => ch.id));

    const newEnrolled = currentUser.enrolledCourseIds.includes(courseId)
      ? currentUser.enrolledCourseIds
      : [...currentUser.enrolledCourseIds, courseId];

    const newCompleted = Array.from(new Set([...currentUser.completedChapterIds, ...allChapterIds]));

    setCurrentUser(prev => ({
      ...prev,
      enrolledCourseIds: newEnrolled,
      completedChapterIds: newCompleted,
    }));
  };

  // Actions
  const updateSiteSettings = (newSettings: Partial<SiteSettings>) => {
    setSiteSettings(prev => ({ ...prev, ...newSettings }));
  };

  const addCourse = (newCourse: Course) => {
    setCourses(prev => [newCourse, ...prev]);
  };

  const updateCourse = (updatedCourse: Course) => {
    setCourses(prev => prev.map(c => (c.id === updatedCourse.id ? updatedCourse : c)));
    if (selectedCourse?.id === updatedCourse.id) {
      setSelectedCourse(updatedCourse);
    }
  };

  const deleteCourse = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
    if (selectedCourse?.id === id) {
      setSelectedCourse(courses.find(c => c.id !== id) || null);
    }
  };

  const addTestimonial = (t: Omit<Testimonial, 'id'>) => {
    const newT = { ...t, id: 't-' + Date.now() };
    setTestimonials(prev => [newT, ...prev]);
  };

  const addFAQ = (f: Omit<FAQItem, 'id'>) => {
    const newF = { ...f, id: 'faq-' + Date.now() };
    setFaqs(prev => [...prev, newF]);
  };

  const deleteFAQ = (id: string) => {
    setFaqs(prev => prev.filter(f => f.id !== id));
  };

  const openCheckout = (course: Course) => {
    setCheckoutCourse(course);
    setIsCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setCheckoutCourse(null);
  };

  const completeEnrollment = (courseId: string, _paymentMethod: PaymentMethod) => {
    if (!currentUser.enrolledCourseIds.includes(courseId)) {
      setCurrentUser(prev => ({
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
      }));
    }
    closeCheckout();
    navigateToCourse(courseId);
  };

  const markChapterCompleted = (chapterId: string) => {
    if (!currentUser.completedChapterIds.includes(chapterId)) {
      setCurrentUser(prev => ({
        ...prev,
        completedChapterIds: [...prev.completedChapterIds, chapterId],
      }));
    }
  };

  const navigateToCourse = (courseId: string) => {
    const target = courses.find(c => c.id === courseId);
    if (target) {
      setSelectedCourse(target);
      setActiveTab('course-detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const startCourseLMS = (courseId: string, chapterId?: string) => {
    const target = courses.find(c => c.id === courseId);
    if (target) {
      setSelectedCourse(target);
      // Select first chapter if none specified
      const firstChapter = target.modules[0]?.chapters[0]?.id || null;
      setActiveChapterId(chapterId || firstChapter);
      setActiveTab('lms-player');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        courses,
        selectedCourse,
        setSelectedCourse,
        activeChapterId,
        setActiveChapterId,
        currentUser,
        setCurrentUser,
        isLoggedIn,
        setIsLoggedIn,
        isAdmin,
        setIsAdmin,
        isAuthModalOpen,
        authMode,
        openAuthModal,
        closeAuthModal,
        handleLogin,
        handleRegister,
        handleLogout,
        siteSettings,
        updateSiteSettings,
        courseReviews,
        addCourseReview,
        isCourseCompleted,
        hasUserReviewedCourse,
        getCourseRatingStats,
        markAllChaptersCompleted,
        testimonials,
        faqs,
        addTestimonial,
        addFAQ,
        deleteFAQ,
        addCourse,
        updateCourse,
        deleteCourse,
        isCheckoutOpen,
        checkoutCourse,
        openCheckout,
        closeCheckout,
        completeEnrollment,
        markChapterCompleted,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        navigateToCourse,
        startCourseLMS,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
