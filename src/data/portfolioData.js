export const profileData = {
  name: "Danish Farhan",
  alternateName: "Md Sonu",
  brandName: "Danish",
  brandExt: ".dev",
  url: "https://danishdev.in",
  email: "mdd301396@gmail.com",
  phone: "+91 9142387621",
  phoneHref: "tel:+919142387621",
  location: "Araria, Bihar, India",
  shortLocation: "Bihar, India",
  availability: "Available for internships & full-stack roles",
  heroStatus: "Open to work",
  degree: "BCA · VVIT",
  primaryStack: "MERN · Next.js",
  avatar: "/portfolio_img.jpeg",
  github: "https://github.com/md-sonu07",
  linkedin: "https://www.linkedin.com/in/md-sonu/",
  instagram: "https://www.instagram.com/danish_farhan07/",
  typingPhrases: [
    "Software Engineer.",
    "Full-stack web developer.",
    "Clean, fast, shipped.",
    "MERN & Next.js specialist.",
  ],
  pillars: [
    {
      num: "01 / FRONTEND",
      title: "Clean, fast UI",
      description:
        "React 19, Next.js 16, Tailwind CSS, Redux Toolkit & responsive layouts.",
    },
    {
      num: "02 / BACKEND",
      title: "Secure APIs",
      description:
        "Node.js, Express, Django REST, JWT rotation, RBAC & Razorpay webhooks.",
    },
    {
      num: "03 / DELIVERY",
      title: "Shipped & tested",
      description:
        "MongoDB Atlas, Jest, GitHub Actions, Linux VPS, Nginx & PM2.",
    },
  ],
  proofItems: [
    {
      title: "Full-Stack MERN",
      description: "React 19, Next.js 16, Node.js & MongoDB",
    },
    {
      title: "Security first",
      description: "JWT rotation, RBAC & Zod validation",
    },
    {
      title: "Production ready",
      description: "CI/CD, Linux VPS, Nginx & PM2",
    },
    {
      title: "Clean craft",
      description: "Responsive UI built to stay fast",
    },
  ],
  stats: [
    { value: "21", label: "Projects" },
    { value: "21", label: "Live sites" },
    { value: "3+", label: "Years" },
  ],
  journey: [
    {
      title: "Full-Stack Developer",
      date: "2023 – Present",
      org: "Independent & Collaborative Projects",
      description:
        "Shipped CRMSTECH, Prayogshala, and Zoya Education Center & Trust with auth pipelines, Razorpay payments, and CI/CD deployment.",
    },
    {
      title: "Bachelor of Computer Applications (BCA)",
      date: "2024 – Present",
      org: "Vidya Vihar Institute of Technology (VVIT)",
      description:
        "Focused on full-stack web engineering, databases, and software fundamentals.",
    },
    {
      title: "Senior Secondary (12th / +2)",
      date: "2022 – 2024",
      org: "Bihar School Examination Board (BSEB)",
      description:
        "Commerce stream — Business Studies, Accountancy, and Economics.",
    },
    {
      title: "Secondary (10th Grade)",
      date: "2020 – 2022",
      org: "Bihar School Examination Board (BSEB)",
      description:
        "Built academic discipline and early interest in web technology.",
    },
  ],
  ribbonItems: [
    "React 19",
    "Next.js 16",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Django REST",
    "Tailwind CSS",
    "JWT & RBAC",
    "Razorpay",
    "GitHub Actions",
    "Nginx & PM2",
  ],
  inquiryTopics: [
    { id: "Internship", label: "Internship" },
    { id: "Full-Stack Role", label: "Full-Stack Role" },
    { id: "Freelance Project", label: "Freelance" },
  ],
  documents: [
    {
      id: "resume",
      shortLabel: "Resume",
      title: "Resume",
      subtitle: "Recruiter-ready snapshot",
      pages: 1,
      pageLabel: "1 page",
      size: "94 KB",
      format: "PDF",
      summary:
        "Concise one-page overview built for fast screening — experience, core stack, key live builds, and education.",
      highlights: [
        "CRMS TECH full-stack role",
        "5 featured production & AI builds",
        "React, Next.js, Node, Django & MongoDB",
        "BCA · VVIT (2024–2027)",
      ],
      href: "/docs/Md_Sonu_Resume.pdf",
      filename: "Md_Sonu_Resume.pdf",
    },
    {
      id: "cv",
      shortLabel: "Full CV",
      title: "Curriculum Vitae",
      subtitle: "Complete technical dossier",
      pages: 3,
      pageLabel: "3 pages",
      size: "115 KB",
      format: "PDF",
      summary:
        "Detailed three-page archive covering all shipped apps, AI/map integrations, VPS deployment workflows, and academics.",
      highlights: [
        "7 main + 4 additional projects (11 total)",
        "AI, Gemini, PyTorch & MapLibre builds",
        "Linux VPS, Nginx, Gunicorn & PM2",
        "Full CRMS TECH scope & education",
      ],
      href: "/docs/Md_Sonu_CV.pdf",
      filename: "Md_Sonu_CV.pdf",
    },
  ],
};

export const projectCategories = [
  {
    id: "Company",
    num: "01",
    label: "Company Projects",
    description:
      "Production SaaS products, platforms, and portals shipped under CRMS TECH and its subdomains.",
  },
  {
    id: "Client",
    num: "02",
    label: "Client Projects",
    description:
      "Custom websites and web applications built for real businesses, clinics, and educational institutions.",
  },
  {
    id: "Web App",
    num: "03",
    label: "Web Apps & Products",
    description:
      "Full-stack applications, hyperlocal platforms, and independent engineering builds.",
  },
  {
    id: "Practice",
    num: "04",
    label: "Practice & Early Builds",
    description:
      "Early learning projects created while mastering HTML, CSS, JavaScript, and API integration.",
  },
];

export const projectsData = [
  // ── 01 / Company Projects (CRMS TECH & subdomains) ──────────────────
  {
    id: "crmstech",
    title: "CRMSTECH",
    category: "Company",
    stage: "lav",
    featured: true,
    summary:
      "Official platform for CRMS TECH showcasing custom web, mobile, CRM/ERP & AI software services and certified internships.",
    highlights: [
      "Primary company web platform serving Patna, Delhi NCR, and Purnia.",
      "Built with Next.js, React, Node.js, and MongoDB.",
      "Live in production at crmstech.com.",
    ],
    stack: ["Next.js", "React", "Node.js", "MongoDB"],
    image: "/projectImg/crmstech.webp?v=2",
    imageAlt: "CRMSTECH company platform hero screenshot",
    demoUrl: "https://crmstech.com/",
    githubUrl: "https://github.com/sadique-cws/CRMS-TECH",
  },
  {
    id: "prayogshala",
    title: "Prayogshala",
    category: "Company",
    stage: "peach",
    featured: true,
    summary:
      "STEM education platform for science kits, robotics, drones, 3D printing projects, courses, and school lab setups.",
    highlights: [
      "Clean responsive interface with courses, lab setup info, and e-commerce flows.",
      "Designed to support hands-on STEM learning for students and schools.",
      "Live in production at prayogshala.cc.",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "MERN"],
    image: "/projectImg/prayogshala.webp?v=2",
    imageAlt: "Prayogshala STEM education platform hero screenshot",
    demoUrl: "https://www.prayogshala.cc/",
    githubUrl: "https://github.com/md-sonu07/prayogshala",
  },
  {
    id: "school-crmstech",
    title: "CRMS School",
    category: "Company",
    stage: "sky",
    featured: true,
    summary:
      "All-in-one school management ERP with student records, fee collection, attendance tracking, online exams, and 50+ modules.",
    highlights: [
      "Complete digital ERP covering academics, fees, attendance, and reporting.",
      "Built under the CRMS TECH product ecosystem for modern schools.",
      "Live in production at school.crmstech.com.",
    ],
    stack: ["React", "Next.js", "Node.js", "Tailwind CSS"],
    image: "/projectImg/school-crmstech.webp",
    imageAlt: "CRMS School ERP hero screenshot",
    demoUrl: "https://school.crmstech.com/",
    githubUrl: null,
  },
  {
    id: "view-crmstech",
    title: "CRMS View",
    category: "Company",
    stage: "sage",
    featured: false,
    summary:
      "Smart classroom OS and management platform connecting educators, administration, and interactive digital smart boards.",
    highlights: [
      "Pin-based teacher login and organization portal interface.",
      "Designed specifically for interactive classroom smart boards.",
      "Live in production at view.crmstech.com.",
    ],
    stack: ["React", "Tailwind CSS", "Web App"],
    image: "/projectImg/view-crmstech.webp",
    imageAlt: "CRMS View smart classroom OS hero screenshot",
    demoUrl: "https://view.crmstech.com/",
    githubUrl: null,
  },
  {
    id: "studio-crmstech",
    title: "CRMS Studio",
    category: "Company",
    stage: "sand",
    featured: false,
    summary:
      "Multi-vertical SaaS OS for dance, yoga, meditation, gym, and study library studios with QR attendance and billing.",
    highlights: [
      "Multi-tenant platform automating seat allocations, admissions, and subscriptions.",
      "Supports QR attendance workflows across diverse studio verticals.",
      "Live in production at studio.crmstech.com.",
    ],
    stack: ["Next.js", "React", "Node.js", "MongoDB"],
    image: "/projectImg/studio-crmstech.webp",
    imageAlt: "CRMS Studio multi-vertical SaaS hero screenshot",
    demoUrl: "https://studio.crmstech.com/",
    githubUrl: null,
  },
  {
    id: "digitalmitra",
    title: "Digital Mitra CRM",
    category: "Company",
    stage: "lav",
    featured: false,
    summary:
      "3-stage multi-tenant CRM built for educational institutes covering enquiry capture, admissions, fee ledgers, and placements.",
    highlights: [
      "Isolated multi-tenant dashboard replacing spreadsheets for training centers.",
      "Automated ID generation, fee slips, and campus placement tracking.",
      "Live in production at digitalmitra.crmstech.com.",
    ],
    stack: ["React", "Node.js", "MongoDB", "SaaS"],
    image: "/projectImg/digitalmitra.webp",
    imageAlt: "Digital Mitra CRM hero screenshot",
    demoUrl: "https://digitalmitra.crmstech.com/",
    githubUrl: null,
  },
  {
    id: "jobs-crmstech",
    title: "CRMS Careers & Jobs",
    category: "Company",
    stage: "peach",
    featured: false,
    summary:
      "Careers and application portal for CRMS TECH allowing candidates to explore openings and submit applications online.",
    highlights: [
      "Streamlined 2-minute application experience for engineering and product roles.",
      "Highlights opportunities across CRMS School, Prayogshala, and DR MITRA.",
      "Live in production at jobs.crmstech.com.",
    ],
    stack: ["React", "Tailwind CSS", "Web App"],
    image: "/projectImg/jobs-crmstech.webp",
    imageAlt: "CRMS Careers and Jobs portal hero screenshot",
    demoUrl: "https://jobs.crmstech.com/",
    githubUrl: null,
  },

  // ── 02 / Client Projects ────────────────────────────────────────────
  {
    id: "zect",
    title: "Zoya Education Center",
    category: "Client",
    stage: "sky",
    featured: true,
    summary:
      "Portal sharing instant updates on jobs, results, admit cards, and exam syllabi for candidates.",
    highlights: [
      "Fast client-side state powered by Redux Toolkit and Vite.",
      "Structured browsing experience for mobile and desktop users.",
      "Live in production at zoyaeducation.com.",
    ],
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "Vite"],
    image: "/projectImg/zect.webp",
    imageAlt: "Zoya Education Center & Trust education portal screenshot",
    demoUrl: "https://zoyaeducation.com/",
    githubUrl: "https://github.com/md-sonu07/zeck",
  },
  {
    id: "ayushmansikhsha",
    title: "Ayushmann Group of Institutions",
    category: "Client",
    stage: "sage",
    featured: true,
    summary:
      "Institutional website for a coaching & foundation academy offering Classes 1–12, NEET, and JEE preparation in Purnea.",
    highlights: [
      "Covers ICSE, CBSE, BSEB, Foundation, Medical, and Engineering programs.",
      "Built for fast discovery, course clarity, and parent inquiries.",
      "Live in production at ayushmansikhsha.com.",
    ],
    stack: ["React", "Tailwind CSS", "Responsive UI"],
    image: "/projectImg/ayushmansikhsha.webp",
    imageAlt: "Ayushmann Group of Institutions hero screenshot",
    demoUrl: "https://www.ayushmansikhsha.com/",
    githubUrl: null,
  },
  {
    id: "rakshatour",
    title: "RakshaTour",
    category: "Client",
    stage: "sand",
    featured: true,
    summary:
      "Travel agency website for curated Kashmir tour packages covering Srinagar, Gulmarg, Pahalgam, and Sonamarg.",
    highlights: [
      "Showcases hotel stays, Dal Lake houseboats, transfers, and itinerary inquiries.",
      "Designed with warm destination imagery and clear booking CTAs.",
      "Live in production at rakshatour.com.",
    ],
    stack: ["React", "Tailwind CSS", "Responsive UI"],
    image: "/projectImg/rakshatour.webp",
    imageAlt: "RakshaTour Kashmir travel website hero screenshot",
    demoUrl: "https://rakshatour.com/",
    githubUrl: null,
  },
  {
    id: "caskja",
    title: "Sanjay Kumar Jha & Associates",
    category: "Client",
    stage: "lav",
    featured: false,
    summary:
      "Corporate website for a Chartered Accountancy firm providing audit, taxation, NPO advisory, and corporate law services.",
    highlights: [
      "Multi-city practice presence across Patna, Delhi, Mumbai, and Darjeeling.",
      "Credible editorial layout communicating heritage and compliance expertise.",
      "Live in production at caskja.com.",
    ],
    stack: ["React", "Tailwind CSS", "Web App"],
    image: "/projectImg/caskja.webp",
    imageAlt: "Sanjay Kumar Jha & Associates CA firm website hero screenshot",
    demoUrl: "https://caskja.com/",
    githubUrl: null,
  },
  {
    id: "dr-md-aashik",
    title: "Dr. Md. Aashik Clinic",
    category: "Client",
    stage: "peach",
    featured: false,
    summary:
      "Primary healthcare clinic site for Dr. Md. Aashik (EMT, CMS & ED) featuring services, clinic timings, and contact details.",
    highlights: [
      "Mobile-first healthcare landing page for patients in Araria, Bihar.",
      "Clear emergency contact flow and service breakdown.",
      "Hosted live on GitHub Pages.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    image: "/projectImg/dr-md-aashik.webp",
    imageAlt: "Dr. Md. Aashik clinic website hero screenshot",
    demoUrl: "https://md-sonu07.github.io/dr.md.aashik/",
    githubUrl: "https://github.com/md-sonu07/dr.md.aashik",
  },
  {
    id: "ar-computer",
    title: "Azam Computer",
    category: "Client",
    stage: "peach",
    featured: false,
    summary:
      "Informational client website built for Azam Computer showcasing services, courses, and local contact details.",
    highlights: [
      "Clean, fast-loading responsive site hosted on GitHub Pages.",
      "Simple navigation built with core web technologies.",
      "Live at md-sonu07.github.io/ar-computer.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projectImg/ar-computer.webp",
    imageAlt: "Azam Computer client website hero screenshot",
    demoUrl: "https://md-sonu07.github.io/ar-computer/",
    githubUrl: "https://github.com/md-sonu07/ar-computer",
  },

  // ── 03 / Web Apps & Products ────────────────────────────────────────
  {
    id: "waste-chakra",
    title: "WasteChakra",
    category: "Web App",
    stage: "sage",
    featured: false,
    summary:
      "Smart waste-management and resource-recovery platform for doorstep pickups, AI optical sorting, and eco-reward points.",
    highlights: [
      "Tracks adaptive MSW processing through RDF conditioning and recycling.",
      "Users schedule pickups and earn Chakra Points for responsible disposal.",
      "Deployed live on Vercel.",
    ],
    stack: ["React", "Tailwind CSS", "AI Concepts", "Vercel"],
    image: "/projectImg/waste-chakra.webp",
    imageAlt: "WasteChakra smart waste management hero screenshot",
    demoUrl: "https://waste-chakra.vercel.app/",
    githubUrl: "https://github.com/md-sonu07/WasteChakra",
  },
  {
    id: "skoolnet",
    title: "SkoolNet",
    category: "Web App",
    stage: "sage",
    featured: false,
    summary:
      "School management platform with admin dashboard, notifications, pricing plans, and analytics.",
    highlights: [
      "Server-state caching with TanStack Query and Redux Toolkit.",
      "Django backend APIs handling users, campaigns, and analytics.",
      "Live frontend deployed on Vercel at skoolnet-g481-olive.vercel.app.",
    ],
    stack: ["React", "Django", "Redux Toolkit", "TanStack Query"],
    image: "/projectImg/skoolnet.webp",
    imageAlt: "SkoolNet school management platform hero screenshot",
    demoUrl: "https://skoolnet-g481-olive.vercel.app/",
    githubUrl: "https://github.com/md-sonu07/skoolnet",
  },
  {
    id: "momscrunch",
    title: "MomScrunch",
    category: "Web App",
    stage: "sand",
    featured: false,
    summary:
      "Storefront for traditional Bihari thekua and achar with an interactive Leaflet store locator.",
    highlights: [
      "Warm storefront showcasing authentic regional snacks and pickles.",
      "Interactive Leaflet store locator for discovering nearby locations.",
      "Live frontend deployed on Vercel at momscrunch.vercel.app.",
    ],
    stack: ["React", "Django", "Leaflet", "Tailwind CSS"],
    image: "/projectImg/momscrunch.webp",
    imageAlt: "MomScrunch e-commerce storefront hero screenshot",
    demoUrl: "https://momscrunch.vercel.app/",
    githubUrl: "https://github.com/md-sonu07/momscrunch",
  },
  {
    id: "spotly",
    title: "Spotly",
    category: "Web App",
    stage: "sky",
    featured: false,
    summary:
      "Hyperlocal discovery and mobility platform for finding rooms, PGs, restaurants, hospitals, shops, and rides in Purnea.",
    highlights: [
      "Designed for fast local discovery with directions and Spotly Ride flows.",
      "Responsive app-like UI tailored for mobile and desktop users.",
      "Deployed live on Vercel.",
    ],
    stack: ["React", "Tailwind CSS", "Maps", "Vercel"],
    image: "/projectImg/spotly.webp",
    imageAlt: "Spotly hyperlocal discovery app hero screenshot",
    demoUrl: "https://spotly-flax.vercel.app/",
    githubUrl: null,
  },
  {
    id: "dev-adda",
    title: "Dev Adda",
    category: "Web App",
    stage: "lav",
    featured: false,
    summary:
      "Curated tech news and developer intelligence hub covering React, JavaScript, AI, tutorials, and cloud computing.",
    highlights: [
      "Editorial magazine layout highlighting featured engineering stories.",
      "Built for clean readability across desktop and mobile devices.",
      "Deployed live on Vercel.",
    ],
    stack: ["React", "Tailwind CSS", "Vercel"],
    image: "/projectImg/dev-adda.webp",
    imageAlt: "Dev Adda tech news platform hero screenshot",
    demoUrl: "https://dev-adda-news.vercel.app/",
    githubUrl: "https://github.com/md-sonu07/dev.adda",
  },

  // ── 04 / Practice & Early Builds ────────────────────────────────────
  {
    id: "weather-app",
    title: "Weather App",
    category: "Practice",
    stage: "sky",
    featured: false,
    summary:
      "Early practice project for real-time weather updates, 5-day forecasts, and city search with live weather alerts.",
    highlights: [
      "Built while learning asynchronous JavaScript and REST API fetching.",
      "Clean card-based forecast layout with city lookup.",
      "Hosted on GitHub Pages.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "REST API"],
    image: "/projectImg/weather-app.webp",
    imageAlt: "Weather App practice project hero screenshot",
    demoUrl: "https://md-sonu07.github.io/weather.app/",
    githubUrl: "https://github.com/md-sonu07/weather.app",
  },
  {
    id: "movies",
    title: "Movies Search",
    category: "Practice",
    stage: "sand",
    featured: false,
    summary:
      "Early movie search web app built with HTML, Tailwind CSS, and JavaScript featuring personalized greeting prompts.",
    highlights: [
      "Practiced DOM manipulation, API search handling, and Tailwind styling.",
      "Saves a visitor greeting name for a customized header experience.",
      "Hosted on GitHub Pages.",
    ],
    stack: ["HTML", "Tailwind CSS", "JavaScript"],
    image: "/projectImg/movies.webp",
    imageAlt: "Movies Search practice app hero screenshot",
    demoUrl: "https://md-sonu07.github.io/movies/",
    githubUrl: "https://github.com/md-sonu07/movies",
  },
  {
    id: "pmo",
    title: "PMO — Management Theory & MCQ",
    category: "Practice",
    stage: "lav",
    featured: false,
    summary:
      "Study and practice web app organizing Principles of Management theory notes alongside interactive MCQ tests.",
    highlights: [
      "Sidebar topic navigation for quick academic revision.",
      "Clean study layout pairing structured theory notes with MCQs.",
      "Hosted on GitHub Pages.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projectImg/pmo.webp",
    imageAlt: "PMO Management Theory & MCQ App hero screenshot",
    demoUrl: "https://md-sonu07.github.io/PMO/",
    githubUrl: "https://github.com/md-sonu07/PMO",
  },
];

export const toolkitData = [
  {
    num: "01",
    title: "Frontend",
    icon: "frontend",
    rows: [
      ["React 19", "UI & Hooks"],
      ["Next.js 16", "App Router"],
      ["Redux Toolkit", "App state"],
      ["TanStack Query", "Server cache"],
      ["Tailwind CSS", "Design systems"],
      ["Vite & Motion", "Build & anim"],
    ],
  },
  {
    num: "02",
    title: "Backend & APIs",
    icon: "backend",
    rows: [
      ["Node.js", "Runtime"],
      ["Express.js", "REST APIs"],
      ["Django REST", "Python APIs"],
      ["Laravel", "PHP web"],
      ["MVC Pattern", "Architecture"],
      ["SSE", "Real-time"],
    ],
  },
  {
    num: "03",
    title: "Database",
    icon: "database",
    rows: [
      ["MongoDB", "NoSQL DB"],
      ["MongoDB Atlas", "Cloud cluster"],
      ["Mongoose", "Node ODM"],
      ["Schema Design", "Data modeling"],
      ["Aggregation", "Pipelines"],
      ["Indexing", "Performance"],
    ],
  },
  {
    num: "04",
    title: "Auth & Security",
    icon: "security",
    rows: [
      ["JWT & Rotation", "Token auth"],
      ["HttpOnly Cookies", "XSS-safe"],
      ["RBAC & bcrypt", "Access & hash"],
      ["Zod Validation", "Schema guard"],
      ["Helmet & CORS", "Headers"],
      ["Rate Limiting", "Abuse guard"],
    ],
  },
  {
    num: "05",
    title: "Languages",
    icon: "languages",
    rows: [
      ["JavaScript", "ES6+"],
      ["HTML5 & CSS3", "Semantic UI"],
      ["Python", "Django"],
      ["PHP", "Laravel"],
      ["C / C++", "Fundamentals"],
      ["React Native", "Mobile apps"],
    ],
  },
  {
    num: "06",
    title: "Testing & DevOps",
    icon: "devops",
    rows: [
      ["Jest & Supertest", "API tests"],
      ["Git & GitHub", "Version ctrl"],
      ["GitHub Actions", "CI/CD"],
      ["Linux VPS & SSH", "Hosting"],
      ["Nginx & PM2", "Production"],
      ["Razorpay", "Webhooks"],
    ],
  },
];

export const themePresets = [
  { h: 14, s: 0.72, hex: "#E0603D", name: "Terracotta" },
  { h: 32, s: 0.78, hex: "#EB983F", name: "Amber" },
  { h: 48, s: 0.8, hex: "#E8C536", name: "Sun" },
  { h: 142, s: 0.48, hex: "#3DAF61", name: "Forest" },
  { h: 174, s: 0.54, hex: "#31AE9E", name: "Teal" },
  { h: 205, s: 0.66, hex: "#3B95DB", name: "Sky" },
  { h: 234, s: 0.58, hex: "#4A5AD6", name: "Cobalt" },
  { h: 254, s: 0.56, hex: "#7656D4", name: "Lavender" },
  { h: 316, s: 0.6, hex: "#D652B8", name: "Orchid" },
];

export const defaultThemeState = {
  mode: "light",
  nodes: [
    { h: 252, s: 0.56 },
    { h: 292, s: 0.5 },
    { h: 210, s: 0.52 },
  ],
  dotCount: 2,
  intensity: 80,
  grain: 80,
};
