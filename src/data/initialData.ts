import { Course, Testimonial, FAQItem, SiteSettings, UserProfile, CourseReview } from '../types';
import hero3dImg from '../assets/images/hero_3d_ai_website_1784731390779.jpg';
import payment3dImg from '../assets/images/payment_3d_mobile_1784731404860.jpg';
import webCreator3dImg from '../assets/images/ai_web_creator_3d_1784731419781.jpg';
import student3dImg from '../assets/images/student_3d_learning_1784733593632.jpg';
import certificate3dImg from '../assets/images/certificate_3d_award_1784733607804.jpg';
import laptopShowcase3dImg from '../assets/images/laptop_3d_website_showcase_1784733622256.jpg';

export const IMAGES_3D = {
  hero: hero3dImg,
  payment: payment3dImg,
  creator: webCreator3dImg,
  student: student3dImg,
  certificate: certificate3dImg,
  laptop: laptopShowcase3dImg,
};

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  siteName: 'Digital Sénégal Academy',
  logoText: 'Digital Sénégal Academy',
  tagline: 'Devenez créateur de sites web avec l\'IA en quelques heures',
  heroTitle: 'Devenez créateur de sites web avec l\'IA en seulement quelques heures.',
  heroSubtitle: 'Apprenez à créer et vendre des sites web professionnels sans savoir coder. La méthode pas-à-pas ultime pour concevoir et monétiser des projets digitaux en Afrique !',
  primaryColor: 'blue',
  contactEmail: 'contact@digitalsenegalacademy.com',
  contactPhone: '+221 71 115 80 42',
  whatsappNumber: '221711158042',
  currency: 'FCFA',
  announcementBanner: '🔥 OFFRE SPÉCIALE ABOUBACAR DIALLO : 25 000 FCFA AU LIEU DE 50 000 FCFA — ACCÈS IMMÉDIAT VIA WAVE & ORANGE MONEY',
  stripeEnabled: false,
  paypalEnabled: false,
  waveEnabled: true,
  orangeMoneyEnabled: true,
  freeMoneyEnabled: true,
};

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ousmane Diallo',
    role: 'Freelance & Web Designer — Dakar',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    comment: 'En seulement 3 jours de formation, j\'ai réussi à créer mon propre site vitrine et j\'ai décroché mon tout premier client qui m\'a payé 250 000 FCFA. C\'est du jamais vu, l\'IA fait tout le travail pénible !',
    rating: 5,
    courseTitle: 'Formation Complète Création de Sites Web avec l\'IA',
  },
  {
    id: '2',
    name: 'Aminata Ndiaye',
    role: 'Commerçante & Entrepreneure — Thiès',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    comment: 'Avant, les agences me demandaient 400 000 FCFA pour créer ma boutique en ligne. Grâce à Site Internet 221, j\'ai créé mon site e-commerce moi-même en 2h chrono avec le paiement Wave intégré ! Merci infiniment.',
    rating: 5,
    courseTitle: 'Formation Complète Création de Sites Web avec l\'IA',
  },
  {
    id: '3',
    name: 'Mamadou Faye',
    role: 'Consultant Marketing Digital — Saint-Louis',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    comment: 'La pédagogie est exceptionnelle. Le paiement par Wave est hyper simple et l\'accès est instantané. Même sans aucune connaissance en informatique, on réussit à coup sûr.',
    rating: 5,
    courseTitle: 'Formation Complète Création de Sites Web avec l\'IA',
  },
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: '1',
    question: 'Ai-je besoin de savoir coder ou d\'avoir des connaissances techniques ?',
    answer: 'Absolument PAS ! La formation est spécialement conçue pour les débutants complets. Nous vous montrons pas-à-pas comment utiliser l\'Intelligence Artificielle pour générer le code, la structure, le design et les textes automatiquement.',
    category: 'Général',
  },
  {
    id: '2',
    question: 'Comment puis-je payer par Wave ou Orange Money ?',
    answer: 'C\'est extrêmement simple ! Cliquez sur n\'importe quel bouton "Acheter maintenant". Choisissez Wave ou Orange Money, entrez votre numéro de téléphone et validez la transaction directement depuis votre mobile. Votre accès vidéo HD est débloqué immédiatement.',
    category: 'Paiement',
  },
  {
    id: '3',
    question: 'Puis-je gagner de l\'argent en vendant des sites web à des clients ?',
    answer: 'Oui ! Le dernier module est un guide commercial complet qui vous apprend exactement comment trouver des PME, restaurants, commerçants et freelances prêts à vous payer entre 150 000 FCFA et 500 000 FCFA par site.',
    category: 'Opportunités',
  },
  {
    id: '4',
    question: 'Combien de temps dure la formation et ai-je accès à vie ?',
    answer: 'La formation contient plus de 6 heures de vidéos HD découpées en courtes leçons pratiques. Une fois inscrit, vous avez un ACCÈS ILLIMITÉ À VIE sur votre téléphone, tablette ou ordinateur.',
    category: 'Accès',
  },
  {
    id: '5',
    question: 'Y a-t-il un groupe d\'entraide ou un support si j\'ai des questions ?',
    answer: 'Oui ! Vous rejoindrez notre groupe privé WhatsApp / Telegram VIP où le formateur et les autres étudiants répondent à vos questions 7j/7 pour vous garantir une réussite à 100%.',
    category: 'Support',
  },
];

export const SAMPLE_VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-creation-site-ia',
    title: 'Formation Ultime : Créer des Sites Web Professionnels avec l\'IA (Sans Coder)',
    slug: 'creer-site-web-intelligence-artificielle-sans-coder',
    shortDescription: 'Découvrez la méthode secrète pour générer, publier et vendre des sites web d\'entreprise, vitrines et e-commerce en quelques minutes grâce à l\'IA.',
    fullDescription: 'Cette formation vidéo pas-à-pas vous guide de A à Z. Vous allez apprendre à maîtriser les meilleurs outils d\'Intelligence Artificielle (ChatGPT-4o, Claude 3.5, v0, Framer IA, Wix IA, Midjourney) pour concevoir des sites d\'une beauté à couper le souffle, intégrer les paiements mobiles (Wave & Orange Money) et monétiser vos compétences immédiatement.',
    category: 'Création Web & IA',
    level: 'Tous niveaux',
    duration: '6h 45min',
    modulesCount: 5,
    lessonsCount: 26,
    price: 25000,
    originalPrice: 50000,
    rating: 4.9,
    reviewsCount: 1240,
    thumbnail: hero3dImg,
    bannerImage: webCreator3dImg,
    instructor: {
      name: 'Aboubacar Diallo',
      role: 'Fondateur de Site Internet 221 & Expert IA Web',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
      bio: 'Formateur et consultant en transformation digitale basé à Dakar. Il a accompagné plus de 1 200 apprenants vers la maîtrise des outils IA pour créer des sites web profitables.',
    },
    isBestseller: true,
    whatYouWillLearn: [
      'Générer l\'architecture et la structure d\'un site web complet en 5 minutes avec l\'IA',
      'Créer votre tout premier site vitrine ou e-commerce sans écrire une seule ligne de code',
      'Personnaliser le design, les couleurs, typographies et visuels 3D générés par l\'IA',
      'Publier votre site sur Internet avec nom de domaine personnalisé et intégrer Wave & Orange Money',
      'Trouver vos premiers clients d\'entreprise et vendre vos prestations de 150 000 FCFA à 500 000 FCFA',
      'Obtenir votre certificat d\'accomplissement nominatif délivré par Aboubacar Diallo',
    ],
    prerequisites: [
      'Un ordinateur ou un smartphone avec connexion Internet',
      'AUCUNE connaissance préalable en programmation requise',
      'La motivation d\'apprendre une compétence d\'avenir hautement rémunérée',
    ],
    modules: [
      {
        id: 'm1',
        title: 'Module 1 : Découverte de l\'IA',
        chapters: [
          {
            id: 'c1-1',
            title: '1. Introduction générale : Pourquoi l\'IA a tout changé dans le Web',
            duration: '12:10',
            videoUrl: SAMPLE_VIDEOS[0],
            description: 'Présentation par Aboubacar Diallo et panorama des meilleurs générateurs IA de 2026.',
            resources: [
              { name: 'Guide PDF - Les Outils IA Indispensables.pdf', url: '#', size: '1.8 MB' },
            ],
          },
          {
            id: 'c1-2',
            title: '2. Prise en main des assistants IA (ChatGPT-4o, Claude 3.5 & v0)',
            duration: '15:40',
            videoUrl: SAMPLE_VIDEOS[1],
            description: 'Création des comptes gratuits et apprentissage de l\'art du Prompt Engineering.',
            resources: [
              { name: 'Fiche Prompts Ultime par Aboubacar Diallo.docx', url: '#', size: '620 KB' },
            ],
          },
          {
            id: 'c1-3',
            title: '3. Définir le cahier des charges et le contenu de votre projet avec l\'IA',
            duration: '18:20',
            videoUrl: SAMPLE_VIDEOS[2],
            description: 'Comment générer l\'arborescence, les textes et les fonctionnalités d\'un site en 3 clics.',
          },
        ],
      },
      {
        id: 'm2',
        title: 'Module 2 : Création du premier site',
        chapters: [
          {
            id: 'c2-1',
            title: '1. Génération automatique de la structure de votre premier site web',
            duration: '22:15',
            videoUrl: SAMPLE_VIDEOS[3],
            description: 'Utiliser v0 et Framer IA pour obtenir un site complet en moins de 10 minutes.',
            resources: [
              { name: 'Templates de Départ Prêts à l\'Emploi.pdf', url: '#', size: '2.1 MB' },
            ],
          },
          {
            id: 'c2-2',
            title: '2. Assemblage des sections : Hero, À Propos, Services et Formulaire',
            duration: '20:05',
            videoUrl: SAMPLE_VIDEOS[0],
            description: 'Technique glisser-déposer et organisation intuitive de vos pages.',
          },
          {
            id: 'c2-3',
            title: '3. Test et rendu responsive immédiat sur téléphone et ordinateur',
            duration: '14:30',
            videoUrl: SAMPLE_VIDEOS[1],
            description: 'Vérifier la fluidité de votre site sur tous les écrans.',
          },
        ],
      },
      {
        id: 'm3',
        title: 'Module 3 : Personnalisation du design',
        chapters: [
          {
            id: 'c3-1',
            title: '1. Choisir des palettes de couleurs et typographies captivantes',
            duration: '19:40',
            videoUrl: SAMPLE_VIDEOS[2],
            description: 'Créer une charte graphique professionnelle adaptée à votre secteur d\'activité.',
          },
          {
            id: 'c3-2',
            title: '2. Génération de visuels 3D, logos et illustrations avec Midjourney & DALL-E',
            duration: '25:10',
            videoUrl: SAMPLE_VIDEOS[3],
            description: 'Apprenez à créer des icônes 3D, des maquettes d\'ordinateurs et des diplômes d\'exception.',
          },
        ],
      },
      {
        id: 'm4',
        title: 'Module 4 : Publication du site',
        chapters: [
          {
            id: 'c4-1',
            title: '1. Réserver votre nom de domaine (.sn, .com) et mettre votre site en ligne',
            duration: '16:00',
            videoUrl: SAMPLE_VIDEOS[0],
            description: 'Déploiement en 1 clic avec certificat SSL sécurisé gratuit.',
          },
          {
            id: 'c4-2',
            title: '2. Intégration des moyens de paiement mobiles Wave et Orange Money',
            duration: '28:45',
            videoUrl: SAMPLE_VIDEOS[1],
            description: 'Permettre à vos visiteurs de payer en toute sécurité via leur téléphone.',
            resources: [
              { name: 'Kit d_Intégration Bouton Wave & OM.zip', url: '#', size: '4.5 MB' },
            ],
          },
        ],
      },
      {
        id: 'm5',
        title: 'Module 5 : Comment trouver des clients et gagner de l\'argent',
        chapters: [
          {
            id: 'c5-1',
            title: '1. Fixer vos tarifs de 150 000 FCFA à 500 000 FCFA par site',
            duration: '21:15',
            videoUrl: SAMPLE_VIDEOS[2],
            description: 'Technique pour présenter une offre irrésistible et rédiger des devis professionnels.',
          },
          {
            id: 'c5-2',
            title: '2. Prospection terrain & en ligne : Décrocher ses 3 premiers clients en 14 jours',
            duration: '32:00',
            videoUrl: SAMPLE_VIDEOS[3],
            description: 'Méthode d\'Aboubacar Diallo pour contacter les commerçants, PME et restaurants locaux.',
            resources: [
              { name: 'Modèle de Contrat Freelance Aboubacar Diallo.docx', url: '#', size: '1.2 MB' },
              { name: 'Script WhatsApp de Prospection Client.pdf', url: '#', size: '900 KB' },
            ],
          },
        ],
      },
    ],
  },
];

export const INITIAL_USER: UserProfile = {
  id: 'usr-221',
  name: 'Amadou Sow',
  email: 'amadou.sow@example.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
  role: 'student',
  enrolledCourseIds: [],
  completedChapterIds: [],
  joinedDate: '2026-07-22',
};

export const INITIAL_COURSE_REVIEWS: CourseReview[] = [
  {
    id: 'rev-1',
    courseId: 'course-creation-site-ia',
    userId: 'usr-101',
    userName: 'Ousmane Diallo',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    comment: 'La meilleure formation que j\'ai suivie au Sénégal ! J\'ai créé le site d\'un restaurant à Almadies en 1 après-midi et j\'ai été payé 300 000 FCFA via Wave. Merci Aboubacar !',
    createdAt: '18 Juillet 2026',
  },
  {
    id: 'rev-2',
    courseId: 'course-creation-site-ia',
    userId: 'usr-102',
    userName: 'Fatou Bintou Ndiaye',
    userAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    comment: 'Je n\'y connaissais strictement rien en informatique. Grâce aux leçons pas-à-pas, j\'ai lancé mon site de vente de vêtements avec paiement Orange Money. Tout fonctionne à merveille.',
    createdAt: '14 Juillet 2026',
  },
  {
    id: 'rev-3',
    courseId: 'course-creation-site-ia',
    userId: 'usr-103',
    userName: 'Cheikh Tidiane Cissé',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    comment: 'Incroyable rentabilité ! Le paiement Wave a pris 10 secondes et j\'ai eu accès immédiatement au cours. Le groupe WhatsApp privé est un gros plus.',
    createdAt: '10 Juillet 2026',
  },
];
