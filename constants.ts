import { Translations, Language } from './types';
import { Pickaxe, RefreshCw, Droplets, Waves } from 'lucide-react';

export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/212600574866",
  instagram: "https://www.instagram.com/africpools",
  facebook: "https://web.facebook.com/Travuax?mibextid",
  email: "mailto:africpools@gmail.com",
  phoneDisplay: "+212 600 57 48 66"
};

export const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    metaTitle: "Construction Piscine Maroc | AFRICPOOLS",
    metaDesc: "AFRICPOOLS, spécialiste en construction, rénovation et maintenance de piscines au Maroc.",
    hero: {
      title: "Construisez la Piscine de Vos Rêves",
      subtitle: "L'excellence en construction, rénovation et maintenance de piscines au Maroc.",
      cta: "Devis Gratuit via WhatsApp"
    },
    stats: {
      pools: "Piscines Construites",
      years: "Années d'Expérience",
      experts: "Experts Qualifiés",
      locations: "Villes Couvertes"
    },
    about: {
      title: "À Propos de AFRICPOOLS",
      description: "AFRICPOOLS est une entreprise marocaine spécialisée dans l’architecture, la conception et la réalisation de piscines clé en main. Elle propose des services complets incluant la construction et la rénovation de piscines, les piscines longos, les spas et jacuzzis, ainsi que la maintenance et l’entretien professionnels, en garantissant qualité, durabilité et finitions haut de gamme sur l’ensemble du territoire marocain.",
      features: ["Design Personnalisé", "Matériaux Premium", "Garantie Décennale", "Support 24/7"],
      cta: "En Savoir Plus"
    },
    videoShowcase: {
      title: "Nos Réalisations en Vidéo",
      subtitle: "Plongez au cœur de nos chantiers et découvrez notre savoir-faire en action."
    },
    services: {
      title: "Nos Services",
      subtitle: "Une gamme complète de services pour votre espace aquatique",
      items: [
        { id: 'construction', title: "Construction de Piscines", description: "Conception et construction de piscines en béton, à débordement et miroir avec des finitions haut de gamme.", iconName: 'construction' },
        { id: 'renovation', title: "Rénovation", description: "Donnez une seconde vie à votre piscine. Modernisation des équipements, étanchéité et nouveau revêtement.", iconName: 'renovation' },
        { id: 'maintenance', title: "Maintenance & Entretien", description: "Services de nettoyage régulier, traitement de l'eau et vérification technique pour une eau cristalline.", iconName: 'maintenance' },
        { id: 'spa', title: "Spas & Jacuzzis", description: "Installation de zones de bien-être, spas, jacuzzis et aménagement de locaux techniques performants.", iconName: 'spa' },
      ]
    },
    gallery: {
      title: "Nos Réalisations",
      subtitle: "Découvrez nos projets les plus récents"
    },
    contact: {
      title: "Contactez-nous",
      subtitle: "Prêt à démarrer votre projet ? Discutons-en.",
      address: "Casablanca, Maroc",
      phone: "Téléphone",
      email: "Email",
      cta: "Envoyer un message"
    },
    nav: {
      home: "Accueil",
      about: "À Propos",
      videos: "Vidéos",
      services: "Services",
      gallery: "Galerie",
      contact: "Contact"
    }
  },
  en: {
    metaTitle: "Swimming Pool Construction Morocco | AFRICPOOLS",
    metaDesc: "AFRICPOOLS, specialists in luxury swimming pool construction, renovation, and maintenance in Morocco.",
    hero: {
      title: "Build Your Dream Backyard",
      subtitle: "Excellence in swimming pool construction, renovation, and maintenance in Morocco.",
      cta: "Get a Free Quote"
    },
    stats: {
      pools: "Pools Built",
      years: "Years Experience",
      experts: "Expert Staff",
      locations: "Locations"
    },
    about: {
      title: "About AFRICPOOLS",
      description: "AFRICPOOLS is the leader in aquatic design in Morocco. We transform your outdoor spaces into luxurious havens. Our commitment to quality, aesthetics, and durability makes us the ideal partner for your pool project.",
      features: ["Custom Design", "Premium Materials", "10-Year Warranty", "24/7 Support"],
      cta: "Learn More"
    },
    videoShowcase: {
      title: "Our Video Showcase",
      subtitle: "Dive into our projects and discover our expertise in action."
    },
    services: {
      title: "Our Services",
      subtitle: "A complete range of services for your aquatic space",
      items: [
        { id: 'construction', title: "Pool Construction", description: "Design and construction of concrete, infinity, and mirror pools with high-end finishes.", iconName: 'construction' },
        { id: 'renovation', title: "Renovation", description: "Give your pool a second life. Equipment modernization, waterproofing, and new coating.", iconName: 'renovation' },
        { id: 'maintenance', title: "Maintenance", description: "Regular cleaning services, water treatment, and technical checks for crystal clear water.", iconName: 'maintenance' },
        { id: 'spa', title: "Spas & Jacuzzis", description: "Installation of wellness areas, spas, jacuzzis, and high-performance technical rooms.", iconName: 'spa' },
      ]
    },
    gallery: {
      title: "Our Projects",
      subtitle: "Discover our most recent masterpieces"
    },
    contact: {
      title: "Contact Us",
      subtitle: "Ready to start your project? Let's talk.",
      address: "Casablanca, Morocco",
      phone: "Phone",
      email: "Email",
      cta: "Send Message"
    },
    nav: {
      home: "Home",
      about: "About",
      videos: "Videos",
      services: "Services",
      gallery: "Gallery",
      contact: "Contact"
    }
  },
  ar: {
    metaTitle: "بناء مسابح المغرب | AFRICPOOLS",
    metaDesc: "AFRICPOOLS، متخصصون في بناء وتجديد وصيانة المسابح الفاخرة في المغرب.",
    hero: {
      title: "ابنِ مسبح أحلامك",
      subtitle: "التميز في بناء وتجديد وصيانة المسابح في المغرب.",
      cta: "احصل على عرض مجاني"
    },
    stats: {
      pools: "مسبح تم بناؤه",
      years: "سنوات الخبرة",
      experts: "خبراء مؤهلين",
      locations: "مدن مغطاة"
    },
    about: {
      title: "عن AFRICPOOLS",
      description: "AFRICPOOLS هي الرائدة في التصميم المائي في المغرب. نحن نحول مساحاتكم الخارجية إلى ملاذات فاخرة. التزامنا بالجودة والجمالية والمتانة يجعلنا الشريك المثالي لمشروع مسبحك.",
      features: ["تصميم مخصص", "مواد ممتازة", "ضمان 10 سنوات", "دعم 24/7"],
      cta: "اقرأ المزيد"
    },
    videoShowcase: {
      title: "معرض الفيديو",
      subtitle: "انغمس في مشاريعنا واكتشف خبرتنا في العمل."
    },
    services: {
      title: "خدماتنا",
      subtitle: "مجموعة كاملة من الخدمات لمساحتك المائية",
      items: [
        { id: 'construction', title: "بناء المسابح", description: "تصميم وبناء المسابح الخرسانية، والمسابح اللامتناهية، ومسابح المرايا بتشطيبات راقية.", iconName: 'construction' },
        { id: 'renovation', title: "تجديد المسابح", description: "امنح مسبحك حياة ثانية. تحديث المعدات، العزل المائي، والطلاء الجديد.", iconName: 'renovation' },
        { id: 'maintenance', title: "الصيانة", description: "خدمات التنظيف المنتظمة، معالجة المياه، والفحص التقني لمياه صافية كالكريستال.", iconName: 'maintenance' },
        { id: 'spa', title: "سبا وجاكوزي", description: "تركيب مناطق الاستجمام، والسبا، والجاكوزي، وتجهيز الغرف التقنية عالية الأداء.", iconName: 'spa' },
      ]
    },
    gallery: {
      title: "معرض الأعمال",
      subtitle: "اكتشف أحدث مشاريعنا"
    },
    contact: {
      title: "اتصل بنا",
      subtitle: "هل أنت مستعد لبدء مشروعك؟ لنتحدث.",
      address: "الدار البيضاء، المغرب",
      phone: "هاتف",
      email: "بريد إلكتروني",
      cta: "إرسال رسالة"
    },
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      videos: "فيديوهات",
      services: "الخدمات",
      gallery: "المعرض",
      contact: "اتصل بنا"
    }
  },
  de: {
    metaTitle: "Poolbau Marokko | AFRICPOOLS",
    metaDesc: "AFRICPOOLS, Spezialist für den Bau, die Renovierung und Wartung von Schwimmbädern in Marokko.",
    hero: {
      title: "Bauen Sie Ihren Traumpool",
      subtitle: "Exzellenz im Schwimmbadbau, Renovierung und Wartung in Marokko.",
      cta: "Kostenloses Angebot"
    },
    stats: {
      pools: "Pools Gebaut",
      years: "Jahre Erfahrung",
      experts: "Experten",
      locations: "Standorte"
    },
    about: {
      title: "Über AFRICPOOLS",
      description: "AFRICPOOLS ist führend im Wasserdesign in Marokko. Wir verwandeln Ihre Außenbereiche in luxuriöse Oasen. Unser Engagement für Qualität, Ästhetik und Langlebigkeit macht uns zum idealen Partner für Ihr Poolprojekt.",
      features: ["Individuelles Design", "Premium Materials", "10 Jahre Garantie", "24/7 Support"],
      cta: "Mehr Erfahren"
    },
    videoShowcase: {
      title: "Unser Video-Showcase",
      subtitle: "Tauchen Sie ein in unsere Projekte und entdecken Sie unsere Expertise in Aktion."
    },
    services: {
      title: "Unsere Leistungen",
      subtitle: "Ein komplettes Leistungsspektrum für Ihren Wellnessbereich",
      items: [
        { id: 'construction', title: "Poolbau", description: "Design und Bau von Beton-, Infinity- und Spiegelpools mit hochwertigen Oberflächen.", iconName: 'construction' },
        { id: 'renovation', title: "Renovierung", description: "Geben Sie Ihrem Pool ein zweites Leben. Modernisierung der Ausrüstung, Abdichtung und neue Beschichtung.", iconName: 'renovation' },
        { id: 'maintenance', title: "Wartung", description: "Regelmäßige Reinigung, Wasseraufbereitung und technische Überprüfung für kristallklares Wasser.", iconName: 'maintenance' },
        { id: 'spa', title: "Spas & Whirlpools", description: "Installation von Wellnessbereichen, Spas, Whirlpools und leistungsstarken Technikräumen.", iconName: 'spa' },
      ]
    },
    gallery: {
      title: "Unsere Projekte",
      subtitle: "Entdecken Sie unsere neuesten Meisterwerke"
    },
    contact: {
      title: "Kontaktieren Sie uns",
      subtitle: "Bereit, Ihr Projekt zu starten? Lassen Sie uns sprechen.",
      address: "Casablanca, Marokko",
      phone: "Telefon",
      email: "E-Mail",
      cta: "Nachricht Senden"
    },
    nav: {
      home: "Startseite",
      about: "Über Uns",
      videos: "Videos",
      services: "Leistungen",
      gallery: "Galerie",
      contact: "Kontakt"
    }
  },
  es: {
    metaTitle: "Construcción de Piscinas Marruecos | AFRICPOOLS",
    metaDesc: "AFRICPOOLS, especialistas en construcción, renovación y mantenimiento de piscinas de lujo en Marruecos.",
    hero: {
      title: "Construya la Piscina de Sus Sueños",
      subtitle: "Excelencia en construcción, renovación y mantenimiento de piscinas en Marruecos.",
      cta: "Presupuesto Gratuito por WhatsApp"
    },
    stats: {
      pools: "Piscinas Construidas",
      years: "Años de Experiencia",
      experts: "Expertos Calificados",
      locations: "Ciudades Cubiertas"
    },
    about: {
      title: "Sobre AFRICPOOLS",
      description: "AFRICPOOLS es una empresa marroquí especializada en arquitectura, diseño y realización de piscinas llave en mano. Ofrece servicios completos que incluyen construcción y renovación de piscinas, piscinas tipo lago, spas y jacuzzis, así como mantenimiento y cuidado profesional, garantizando calidad, durabilidad y acabados de alta gama en todo el territorio marroquí.",
      features: ["Diseño Personalizado", "Materiales Premium", "Garantía de 10 Años", "Soporte 24/7"],
      cta: "Saber Más"
    },
    videoShowcase: {
      title: "Nuestros Proyectos en Video",
      subtitle: "Sumérjase en nuestras obras y descubra nuestro saber hacer en acción."
    },
    services: {
      title: "Nuestros Servicios",
      subtitle: "Una gama completa de servicios para su espacio acuático",
      items: [
        { id: 'construction', title: "Construcción de Piscinas", description: "Diseño y construcción de piscinas de hormigón, desbordantes y espejo con acabados de alta gama.", iconName: 'construction' },
        { id: 'renovation', title: "Renovación", description: "Dé una segunda vida a su piscina. Modernización de equipos, impermeabilización y nuevo revestimiento.", iconName: 'renovation' },
        { id: 'maintenance', title: "Mantenimiento", description: "Servicios de limpieza regular, tratamiento del agua y verificación técnica para un agua cristalina.", iconName: 'maintenance' },
        { id: 'spa', title: "Spas y Jacuzzis", description: "Instalación de zonas de bienestar, spas, jacuzzis y acondicionamiento de locales técnicos de alto rendimiento.", iconName: 'spa' },
      ]
    },
    gallery: {
      title: "Nuestras Realizaciones",
      subtitle: "Descubra nuestros proyectos más recientes"
    },
    contact: {
      title: "Contáctenos",
      subtitle: "¿Listo para comenzar su proyecto? Hablemos.",
      address: "Casablanca, Marruecos",
      phone: "Teléfono",
      email: "Correo Electrónico",
      cta: "Enviar mensaje"
    },
    nav: {
      home: "Inicio",
      about: "Sobre Nosotros",
      videos: "Videos",
      services: "Servicios",
      gallery: "Galería",
      contact: "Contacto"
    }
  }
};