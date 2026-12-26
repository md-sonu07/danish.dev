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
    { value: "5", label: "Projects" },
    { value: "3", label: "Live sites" },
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

export const projectsData = [
  {
    id: "crmstech",
    title: "CRMSTECH",
    category: "Full-Stack",
    stage: "lav",
    summary:
      "CRM platform to manage clients, track leads, and organize follow-ups in one clean workflow.",
    highlights: [
      "Centralized client directory, lead pipeline, and follow-up tracking.",
      "Built with Next.js, React, Node.js, and MongoDB.",
      "Live in production at crmstech.com.",
    ],
    stack: ["Next.js", "React", "Node.js", "MongoDB"],
    image: "/projectImg/crmstech.webp",
    imageAlt: "CRMSTECH full-stack CRM platform interface screenshot",
    demoUrl: "https://crmstech.com/",
    githubUrl: "https://github.com/sadique-cws/CRMS-TECH",
  },
  {
    id: "prayogshala",
    title: "Prayogshala",
    category: "Web App",
    stage: "peach",
    summary:
      "Practical learning and lab platform designed to support focused, hands-on education.",
    highlights: [
      "Clean responsive interface built with Next.js, React, and Tailwind CSS.",
      "Distraction-free flow helping learners jump directly into labs.",
      "Live in production at prayogshala.cc.",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "MERN"],
    image: "/projectImg/prayogshala.webp",
    imageAlt: "Prayogshala practical learning web application screenshot",
    demoUrl: "https://prayogshala.cc/",
    githubUrl: "https://github.com/md-sonu07/prayogshala",
  },
  {
    id: "zect",
    title: "Zoya Education Center",
    category: "Web App",
    stage: "sky",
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
    id: "skoolnet",
    title: "SkoolNet",
    category: "Web App",
    stage: "sage",
    summary:
      "School management platform with admin dashboard, notifications, pricing plans, and analytics.",
    highlights: [
      "Server-state caching with TanStack Query and Redux Toolkit.",
      "Django backend APIs handling users, campaigns, and analytics.",
      "Modular component design in React and Tailwind CSS.",
    ],
    stack: ["React", "Django", "Redux Toolkit", "TanStack Query"],
    mockup: "skoolnet",
    demoUrl: null,
    githubUrl: "https://github.com/md-sonu07/skoolnet",
  },
  {
    id: "momscrunch",
    title: "MomScrunch",
    category: "E-Commerce",
    stage: "sand",
    summary:
      "Storefront for traditional Bihari thekua and achar with an interactive Leaflet store locator.",
    highlights: [
      "Warm storefront showcasing authentic regional snacks and pickles.",
      "Interactive Leaflet store locator for discovering nearby locations.",
      "Built with React, Django, Redux Toolkit, and Tailwind CSS.",
    ],
    stack: ["React", "Django", "Leaflet", "Tailwind CSS"],
    mockup: "momscrunch",
    demoUrl: null,
    githubUrl: "https://github.com/md-sonu07/momscrunch",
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
