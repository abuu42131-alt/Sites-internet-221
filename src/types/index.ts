export interface Chapter {
  id: string;
  title: string;
  duration: string; // e.g., "12:45"
  videoUrl: string;
  description?: string;
  resources?: { name: string; url: string; size: string }[];
}

export interface CourseModule {
  id: string;
  title: string;
  chapters: Chapter[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé' | 'Tous niveaux';
  duration: string; // e.g. "18 heures"
  modulesCount: number;
  lessonsCount: number;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  thumbnail: string;
  bannerImage: string;
  instructor: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  whatYouWillLearn: string[];
  prerequisites: string[];
  isBestseller?: boolean;
  isNew?: boolean;
  modules: CourseModule[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
  courseTitle: string;
}

export interface CourseReview {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number; // 1 to 5
  comment: string;
  createdAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'student' | 'admin';
  enrolledCourseIds: string[];
  completedChapterIds: string[];
  joinedDate: string;
}

export interface SiteSettings {
  siteName: string;
  logoText: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryColor: string; // e.g., "blue"
  contactEmail: string;
  contactPhone?: string;
  whatsappNumber?: string;
  currency: string; // "€" or "$" or "FCFA"
  announcementBanner: string;
  stripeEnabled: boolean;
  paypalEnabled: boolean;
  waveEnabled: boolean;
  orangeMoneyEnabled: boolean;
  freeMoneyEnabled: boolean;
}

export type ActiveTab = 
  | 'home'
  | 'about'
  | 'advantages'
  | 'curriculum'
  | 'testimonials'
  | 'faq'
  | 'payment'
  | 'contact'
  | 'catalog'
  | 'course-detail'
  | 'lms-player'
  | 'member-dashboard'
  | 'admin-panel';

export type PaymentMethod = 'stripe' | 'paypal' | 'wave' | 'orange_money' | 'free_money';
