export type Language = "id" | "en" | "ar" | "es" | "zh";

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
  dir: "ltr" | "rtl";
}

export const languages: LanguageOption[] = [
  { code: "id", name: "Indonesia", nativeName: "Bahasa Indonesia", flag: "🇮🇩", dir: "ltr" },
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", dir: "ltr" },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦", dir: "rtl" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", dir: "ltr" },
  { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳", dir: "ltr" },
];

export const translations = {
  id: {
    nav: {
      brand: "Portofolio",
      home: "Beranda",
      skills: "Pendidikan & Keahlian",
      experience: "Pengalaman",
      projects: "Proyek Utama",
      contact: "Kontak",
      contactMe: "Hubungi Saya",
    },
    hero: {
      introBadge: "TENTANG SAYA",
      greeting: "Halo, saya Muhammad Hafizh! Saya seorang Web Developer lulusan Politeknik Negeri Medan.",
      bio: "Berpengalaman dalam merancang dan membangun aplikasi web interaktif, sistem manajemen proyek kolaboratif, serta platform Learning Management System (LMS). Berdedikasi untuk menciptakan solusi digital yang efisien, terstruktur, dan mudah digunakan.",
      btnProjects: "Lihat Proyek Utama",
      btnExperience: "Pengalaman Kerja",
    },
    eduSoftware: {
      eduBadge: "Pendidikan Formal",
      eduTitle: "PENDIDIKAN",
      campusType: "Perguruan Tinggi Negeri",
      campusName: "POLITEKNIK NEGERI MEDAN",
      major: "D3 Manajemen Informatika",
      eduDesc: "Fokus pada Pengembangan Perangkat Lunak, Manajemen Basis Data, Rekayasa Web, & Analisis Sistem Informasi.",
      skillsBadge: "Software & Keahlian",
      skillsTitle: "SOFTWARE & TOOLS",
      categories: {
        all: "Semua",
        languages: "Bahasa Pemrograman",
        frameworks: "Framework",
        tools: "Tools & Basis Data",
      },
    },
    experience: {
      title: "PENGALAMAN",
      subtitle: "Pengalaman Kerja & Magang Industri",
      role: "Web Developer (Magang)",
      period: "Februari 2026 – April 2026",
      desc: "Bertanggung jawab mengembangkan sistem manajemen proyek kolaboratif berbasis web 'Worknest' yang dirancang khusus untuk mempermudah alokasi pekerjaan, penentuan prioritas tugas, dan pemantauan progres tim secara terstruktur di SAE Digital Akademi.",
      achievements: [
        "Mengembangkan platform Worknest (sistem papan Kanban seperti Trello)",
        "Merancang sistem penentuan prioritas & delegasi tugas tim",
        "Mengoptimalkan koordinasi kolaboratif antar-anggota tim SAE Akademi",
      ],
    },
    projects: {
      title: "PROYEK UTAMA",
      subtitle: "Proyek Aplikasi Web Berbasis Produksi & Kolaborasi",
      liveBadge: "Live",
      btnVisit: "Kunjungi Website Live",
      featureHeading: "Fitur & Keunggulan Utama:",
      worknest: {
        title: "Worknest – SAE Digital Akademi",
        category: "Manajemen Proyek Kolaboratif",
        desc: "Sistem manajemen proyek kolaboratif berbasis web yang dikembangkan untuk SAE Digital Akademi dengan konsep yang serupa dengan platform seperti Trello. Sistem ini dirancang untuk membantu tim dalam mengelola proyek, membagi tugas, menentukan prioritas pekerjaan, serta memantau progres tugas secara terstruktur dalam satu platform.",
        highlights: [
          "Papan Kanban & Pembagian Tugas Tim",
          "Sistem Penentuan Prioritas Pekerjaan",
          "Pemantauan Progres & Produktivitas Real-Time",
          "Koordinasi & Kolaborasi Antar-Tim",
        ],
      },
      lms: {
        title: "LMS Sekolah – SMKN 8 Medan",
        category: "Sistem Manajemen Pembelajaran (LMS)",
        desc: "Sistem informasi berbasis web yang dikembangkan untuk mendukung proses pembelajaran digital di lingkungan sekolah. Mengintegrasikan berbagai aktivitas pembelajaran seperti pengelolaan materi, pemberian dan pengumpulan tugas, serta pengelolaan aktivitas guru dan siswa ke dalam satu platform yang terstruktur dan efisien.",
        highlights: [
          "Pengelolaan & Akses Modul Materi Digital",
          "Pengumpulan & Penilaian Tugas Terintegrasi",
          "Pengelolaan Aktivitas Guru & Siswa",
          "Mendukung Transformasi Digital Sekolah",
        ],
      },
    },
    contact: {
      title: "Mari Bekerja Sama",
      emailSubtitle: "Email",
      waSubtitle: "WhatsApp",
    },
    footer: {
      copyright: "Hak Cipta ©",
      allRights: "Muhammad Hafizh Portfolio. Seluruh hak cipta dilindungi.",
      builtWith: "Dibuat dengan Next.js & React",
    },
  },

  en: {
    nav: {
      brand: "Portfolio",
      home: "Home",
      skills: "Education & Software",
      experience: "Experience",
      projects: "Featured Projects",
      contact: "Contact",
      contactMe: "Contact Me",
    },
    hero: {
      introBadge: "ABOUT ME",
      greeting: "Hello, I'm Muhammad Hafizh! I'm a Web Developer graduated from State Polytechnic of Medan.",
      bio: "Experienced in designing and building interactive web applications, collaborative project management systems, and Learning Management Systems (LMS). Dedicated to creating efficient, well-structured, and user-friendly digital solutions.",
      btnProjects: "View Featured Projects",
      btnExperience: "Experience",
    },
    eduSoftware: {
      eduBadge: "Formal Education",
      eduTitle: "EDUCATION",
      campusType: "State Polytechnic University",
      campusName: "STATE POLYTECHNIC OF MEDAN",
      major: "Associate Degree (D3) in Informatics Management",
      eduDesc: "Focused on Software Development, Database Management, Web Engineering, & Information Systems Analysis.",
      skillsBadge: "Software & Tech Stack",
      skillsTitle: "SOFTWARE & TOOLS",
      categories: {
        all: "All",
        languages: "Languages",
        frameworks: "Frameworks",
        tools: "Tools & Database",
      },
    },
    experience: {
      title: "EXPERIENCES",
      subtitle: "Professional Experience & Internship",
      role: "Web Developer (Internship)",
      period: "February 2026 – April 2026",
      desc: "Responsible for developing 'Worknest', a web-based collaborative project management system specially designed to facilitate task allocation, work prioritization, and structured team progress tracking at SAE Digital Akademi.",
      achievements: [
        "Developed Worknest platform (Trello-like Kanban board system)",
        "Designed task prioritization & team delegation systems",
        "Optimized collaborative coordination among SAE Akademi team members",
      ],
    },
    projects: {
      title: "FEATURED PROJECTS",
      subtitle: "Production & Collaborative Web Application Projects",
      liveBadge: "Live",
      btnVisit: "Visit Live Website",
      featureHeading: "Key Features & Highlights:",
      worknest: {
        title: "Worknest – SAE Digital Akademi",
        category: "Collaborative Project Management",
        desc: "A web-based collaborative project management system developed for SAE Digital Akademi inspired by concepts like Trello. Designed to empower teams to manage projects, assign tasks, prioritize workloads, and monitor structured progress in a unified platform.",
        highlights: [
          "Kanban Board & Team Task Distribution",
          "Workload Prioritization & Delegation System",
          "Real-Time Progress & Productivity Monitoring",
          "Cross-Team Collaborative Coordination",
        ],
      },
      lms: {
        title: "School LMS – SMKN 8 Medan",
        category: "Learning Management System",
        desc: "A web-based information platform built to empower digital education within school environments. Unifies learning activities such as digital module distribution, online homework submission and grading, as well as teacher & student activity management into a streamlined portal.",
        highlights: [
          "Digital Learning Module Management & Access",
          "Integrated Assignment Submission & Grading",
          "Comprehensive Teacher & Student Activity Management",
          "Accelerating Digital Transformation in Education",
        ],
      },
    },
    contact: {
      title: "Let's Work Together",
      emailSubtitle: "Email",
      waSubtitle: "WhatsApp",
    },
    footer: {
      copyright: "Copyright ©",
      allRights: "Muhammad Hafizh Portfolio. All rights reserved.",
      builtWith: "Built with Next.js & React",
    },
  },

  ar: {
    nav: {
      brand: "ملف الأعمال",
      home: "الرئيسية",
      skills: "التعليم والبرمجيات",
      experience: "الخبرات",
      projects: "المشاريع المميزة",
      contact: "تواصل معي",
      contactMe: "تواصل الآن",
    },
    hero: {
      introBadge: "نبذة عني",
      greeting: "مرحباً، أنا محمد حفيظ! أنا مطور ويب خريج بوليتكنك ولاية ميدان.",
      bio: "خبير في تصميم وتطوير تطبيقات الويب التفاعلية، وأنظمة إدارة المشاريع الجماعية، ومنصات أنظمة إدارة التعلم (LMS). ملتزم بتقديم حلول رقمية فعالة ومنظمة وسهلة الاستخدام.",
      btnProjects: "عرض المشاريع الرئيسية",
      btnExperience: "الخبرات العملية",
    },
    eduSoftware: {
      eduBadge: "التعليم الأكاديمي",
      eduTitle: "التعليم الأكاديمي",
      campusType: "جامعة بوليتكنك الحكومية",
      campusName: "بوليتكنك ولاية ميدان (POLMED)",
      major: "دبلوم في إدارة المعلوماتية (D3)",
      eduDesc: "التركيز على تطوير البرمجيات، وإدارة قواعد البيانات، وهندسة الويب، وتحليل نظم المعلومات.",
      skillsBadge: "البرمجيات والأدوات",
      skillsTitle: "البرمجيات والأدوات التقنية",
      categories: {
        all: "الكل",
        languages: "لغات البرمجة",
        frameworks: "أطر العمل",
        tools: "الأدوات وقواعد البيانات",
      },
    },
    experience: {
      title: "الخبرات المهنية",
      subtitle: "الخبرات العملية والتدريب الصناعي",
      role: "مطور ويب (تدريب مهني)",
      period: "فبراير 2026 – أبريل 2026",
      desc: "مسؤول عن تطوير نظام 'Worknest'، وهو نظام إدارة مشاريع تعاوني عبر الويب مصمم لتسهيل توزيع المهام وتحديد الأولويات ومتابعة إنجاز الفرق بشكل منظم في أكاديمية SAE الرقمية.",
      achievements: [
        "تطوير منصة Worknest (نظام لوحات كانبان مماثل لـ Trello)",
        "تصميم آليات تحديد الأولويات وتفويض المهام للفرق",
        "تحسين التنسيق والتعاون المشترك بين أعضاء فريق SAE",
      ],
    },
    projects: {
      title: "المشاريع الرئيسية",
      subtitle: "تطبيقات ويب إنتاجية وأنظمة عمل تعاونية",
      liveBadge: "مباشر",
      btnVisit: "زيارة الموقع المباشر",
      featureHeading: "أبرز الميزات والوظائف:",
      worknest: {
        title: "Worknest – أكاديمية SAE الرقمية",
        category: "نظام إدارة المشاريع التعاوني",
        desc: "نظام إدارة مشاريع تعاوني قائم على الويب تم تطويره لأكاديمية SAE الرقمية بمفهوم شبيه بمنصة Trello لمساعدة الفرق في تنظيم وإدارة المهام وتتبع الإنتاجية في منصة واحدة.",
        highlights: [
          "لوحات كانبان وتوزيع المهام الجماعية",
          "نظام ذكي لتحديد أولويات العمل",
          "مراقبة التقدم ومعدل الإنتاجية في الوقت الفعلي",
          "تنسيق فعال بين الفرق المتعددة",
        ],
      },
      lms: {
        title: "منصة LMS المدرسية – SMKN 8 Medan",
        category: "نظام إدارة التعلم المدرسي",
        desc: "نظام معلوماتي تعليمي متكامل تم تطويره لدعم التحول الرقمي في البيئة المدرسية، ويشمل إدارة المواد والوحدات الدراسية وتقديم الواجبات والاختبارات وتقييم أداء المعلمين والطلاب.",
        highlights: [
          "إدارة المواد والوحدات التعليمية الرقمية",
          "تسليم الواجبات والتقييم الإلكتروني المتكامل",
          "إدارة ومتابعة أنشطة المعلمين والطلاب",
          "دعم مسيرة التحول الرقمي للمدرسة",
        ],
      },
    },
    contact: {
      title: "دعنا نعمل معاً",
      emailSubtitle: "البريد الإلكتروني",
      waSubtitle: "واتساب",
    },
    footer: {
      copyright: "حقوق النشر ©",
      allRights: "ملف أعمال محمد حفيظ. جميع الحقوق محفوظة.",
      builtWith: "تم التطوير باستخدام Next.js و React",
    },
  },

  es: {
    nav: {
      brand: "Portafolio",
      home: "Inicio",
      skills: "Educación & Software",
      experience: "Experiencia",
      projects: "Proyectos Destacados",
      contact: "Contacto",
      contactMe: "Contáctame",
    },
    hero: {
      introBadge: "SOBRE MÍ",
      greeting: "¡Hola, soy Muhammad Hafizh! Soy un Desarrollador Web graduado del Politécnico Estatal de Medan.",
      bio: "Experiencia en el diseño y desarrollo de aplicaciones web interactivas, sistemas de gestión de proyectos colaborativos y plataformas de gestión del aprendizaje (LMS). Dedicado a crear soluciones digitales eficientes, estructuradas y fáciles de usar.",
      btnProjects: "Ver Proyectos Destacados",
      btnExperience: "Experiencia",
    },
    eduSoftware: {
      eduBadge: "Educación Formal",
      eduTitle: "EDUCACIÓN",
      campusType: "Universidad Politécnica Estatal",
      campusName: "POLITÉCNICO ESTATAL DE MEDAN",
      major: "Diplomatura (D3) en Gestión Informática",
      eduDesc: "Especializado en Desarrollo de Software, Gestión de Bases de Datos, Ingeniería Web y Análisis de Sistemas de Información.",
      skillsBadge: "Software y Tecnologías",
      skillsTitle: "SOFTWARE Y HERRAMIENTAS",
      categories: {
        all: "Todos",
        languages: "Lenguajes",
        frameworks: "Frameworks",
        tools: "Herramientas y BD",
      },
    },
    experience: {
      title: "EXPERIENCIAS",
      subtitle: "Experiencia Profesional y Pasantías",
      role: "Desarrollador Web (Pasantía / Internship)",
      period: "Febrero 2026 – Abril 2026",
      desc: "Responsable de desarrollar 'Worknest', un sistema web de gestión de proyectos colaborativos diseñado para facilitar la asignación de tareas, priorización del trabajo y monitoreo estructurado del equipo en SAE Digital Akademi.",
      achievements: [
        "Desarrollo de la plataforma Worknest (sistema tipo tablero Kanban / Trello)",
        "Diseño de esquemas de priorización y delegación de tareas en equipo",
        "Optimización de la coordinación colaborativa entre los miembros de SAE Akademi",
      ],
    },
    projects: {
      title: "PROYECTOS DESTACADOS",
      subtitle: "Proyectos de Aplicaciones Web de Producción y Colaboración",
      liveBadge: "En Vivo",
      btnVisit: "Visitar Sitio Web",
      featureHeading: "Características Principales:",
      worknest: {
        title: "Worknest – SAE Digital Akademi",
        category: "Gestión Colaborativa de Proyectos",
        desc: "Sistema de gestión colaborativa de proyectos basado en la web desarrollado para SAE Digital Akademi con un concepto similar a Trello para gestionar tareas, prioridades y monitorear el progreso del equipo.",
        highlights: [
          "Tableros Kanban y Asignación de Tareas",
          "Sistema de Priorización de Carga Laboral",
          "Monitoreo de Productividad y Avance en Tiempo Real",
          "Coordinación y Colaboración Multiequipo",
        ],
      },
      lms: {
        title: "LMS Escolar – SMKN 8 Medan",
        category: "Learning Management System",
        desc: "Plataforma web desarrollada para apoyar el aprendizaje digital en entornos escolares. Integra distribución de módulos, entrega de tareas y administración de actividades docentes y estudiantiles en un solo portal.",
        highlights: [
          "Gestión y Acceso a Módulos Educativos Digitales",
          "Entrega y Calificación Integrada de Tareas",
          "Administración de Actividades de Docentes y Alumnos",
          "Impulso a la Transformación Digital Escolar",
        ],
      },
    },
    contact: {
      title: "Trabajemos Juntos",
      emailSubtitle: "Correo Electrónico",
      waSubtitle: "WhatsApp",
    },
    footer: {
      copyright: "Derechos de autor ©",
      allRights: "Portafolio de Muhammad Hafizh. Todos los derechos reservados.",
      builtWith: "Desarrollado con Next.js & React",
    },
  },

  zh: {
    nav: {
      brand: "作品集",
      home: "首页",
      skills: "教育与技术栈",
      experience: "工作经验",
      projects: "精选项目",
      contact: "联系方式",
      contactMe: "联系我",
    },
    hero: {
      introBadge: "关于我",
      greeting: "您好，我是 Muhammad Hafizh！我是一名毕业于棉兰国立理工学院的 Web 全栈开发工程师。",
      bio: "专注于设计与构建交互式 Web 应用程序、团队协同项目管理系统以及在线学习管理系统 (LMS)。致力于打造高效、结构严谨且体验出色的数字化解决方案。",
      btnProjects: "查看核心项目",
      btnExperience: "工作经验",
    },
    eduSoftware: {
      eduBadge: "正规教育背景",
      eduTitle: "教育背景",
      campusType: "国立理工大学",
      campusName: "棉兰国立理工学院 (POLMED)",
      major: "信息管理专业 (大专 D3)",
      eduDesc: "主修软件工程、数据库系统管理、Web 开发工程及信息系统架构分析。",
      skillsBadge: "软件与技术工具",
      skillsTitle: "软件与技能技术栈",
      categories: {
        all: "全部",
        languages: "编程语言",
        frameworks: "开发框架",
        tools: "工具与数据库",
      },
    },
    experience: {
      title: "工作经验",
      subtitle: "专业实习与工业项目经验",
      role: "Web 开发工程师 (实习)",
      period: "2026年2月 – 2026年4月",
      desc: "负责在 SAE Digital Akademi 开发协同项目管理平台 'Worknest'，旨在优化团队任务分配、优先级排序与项目进度追踪。",
      achievements: [
        "主导开发 Worknest 协作看板平台 (类 Trello 体系)",
        "设计任务优先级划分与团队委派调度机制",
        "大幅提升 SAE Akademi 团队成员之间的跨部门协同效率",
      ],
    },
    projects: {
      title: "精选项目",
      subtitle: "生产级 Web 应用程序与协同系统实战",
      liveBadge: "在线运行",
      btnVisit: "访问在线网站",
      featureHeading: "核心功能与技术亮点：",
      worknest: {
        title: "Worknest – SAE Digital Akademi",
        category: "团队协同项目管理系统",
        desc: "为 SAE Digital Akademi 量身打造的 Web 协同管理系统，采用类 Trello 的看板理念，统一管理任务分配、优先级与团队生产力。",
        highlights: [
          "看板 (Kanban) 视图与任务协同分发",
          "工作优先级与智能调度体系",
          "实时进度追踪与团队效能分析",
          "支持多团队高效协作与沟通",
        ],
      },
      lms: {
        title: "校园在线教学系统 LMS – SMKN 8 Medan",
        category: "学习管理系统 (LMS)",
        desc: "专为学校数字化教学研发的 Web 信息系统。整合了教学课件分发、作业提交与智能批改、师生教学活动监管于一体的高效平台。",
        highlights: [
          "数字化课件与教学资源集中管理",
          "作业在线提交与成绩评定闭环",
          "教师授课与学生学习全流程管理",
          "全方位助力学校数字化转型与教学升级",
        ],
      },
    },
    contact: {
      title: "期待与您携手合作",
      emailSubtitle: "电子邮箱",
      waSubtitle: "WhatsApp",
    },
    footer: {
      copyright: "版权所有 ©",
      allRights: "Muhammad Hafizh 作品集. 保留所有权利.",
      builtWith: "基于 Next.js 与 React 构建",
    },
  },
};
