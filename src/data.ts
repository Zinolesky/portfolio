export type ProjectCategory = "Mobile" | "Backend & APIs" | "Web & Desktop";

export interface Project {
  id: string;
  title: string;
  shortName?: string;
  date: string;
  categories: ProjectCategory[];
  stack: string[];
  flow?: string[];
  points: string[];
  repo?: string;
  live?: string;
  video?: string;
  image?: string;
  orientation?: "portrait" | "landscape";
  iconGradient?: string;
  iconKey?: "shield" | "map" | "video" | "pitch";
}

export const profile = {
  name: "Efezino Taigbenu",
  title: "Backend & Mobile Software Engineer",
  summary:
    "Specializing in Python (Django, FastAPI), .NET 8 (C#), Go, and cross-platform mobile development (React Native, Flutter). Experienced in offline-first systems, containerized microservices, spatial databases (PostGIS), and production AI integrations.",
  location: "Lagos, Nigeria",
  email: "taigbenuefezino@gmail.com",
  github: "https://github.com/Zinolesky",
  linkedin: "https://linkedin.com/in/efezino-taigbenu-8a769a285",
  resumeUrl: "/Efezino_Taigbenu_Resume.pdf",
};

export const skills: Record<string, string[]> = {
  Languages: ["Python", "C#", "Go", "Kotlin", "Dart", "JavaScript / TypeScript", "SQL"],
  "Backend & Desktop": [
    "FastAPI",
    "Django",
    "ASP.NET Core (.NET 8)",
    "EF Core 8",
    "SQLModel",
    "Node.js",
    "Flask",
    "REST APIs",
    "Microservices",
    "WPF (MVVM)",
    "PyQt5",
  ],
  "Mobile & Web": [
    "React Native (Expo)",
    "Reanimated & FlashList",
    "Flutter (CustomPainter)",
    "Kotlin Native Modules",
    "Next.js",
    "React (Vite PWA)",
    "WebExtensions (Gecko)",
    "PDF.js",
  ],
  "Data & Spatial": [
    "PostgreSQL 16",
    "PostGIS (GiST)",
    "Supabase (Realtime, Auth, RLS)",
    "SQLite (WAL)",
    "JSI SQLite",
  ],
  "Cloud, DevOps & Testing": [
    "Docker",
    "Docker Compose",
    "GitHub Actions CI/CD",
    "Nginx",
    "Vercel",
    "Railway",
    "pytest",
    "Go Test (-race)",
    "Node Test",
    "Ruff",
    "Git",
  ],
  "AI, Security & Systems": [
    "Gemini Multimodal API",
    "PyMuPDF",
    "Tesseract OCR",
    "NumPy",
    "Google Maps API",
    "Argon2id & Windows DPAPI",
    "Win32 PE Patching",
    "ESC/POS",
  ],
};

export const education = {
  school: "Bowen University",
  location: "Iwo, Nigeria",
  degree: "B.Sc. in Computer Science",
  graduated: "June 2026",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "System Architecture",
    "Operating Systems",
    "Compiler Design",
    "Object-Oriented Programming",
    "Artificial Intelligence",
  ],
};

export const certification = {
  issuer: "New Horizons Nigeria",
  title: "Certificate of Completion",
  credential: "Credential: NHN 148044",
  topics: ["Machine Learning", "Python Programming", "Web Frontend", "Web Backend"],
};

export const experience = [
  {
    company: "Pufferfish Technology Limited",
    location: "Lekki, Lagos State",
    role: "Industrial Training Intern, HR & Administration",
    period: "July - September 2024",
    points: [
      "Engineered structured spreadsheet workflows with automated validation rules across 100+ master employee datasets.",
      "Reduced cross-departmental record request turnaround time by 25% by automating document tracking and reporting pipelines.",
      "Standardized digital record-keeping schemas across HR systems and delivered weekly quantitative audit reports.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "zero-browser",
    title: "Zero Browser — Privacy-First Ad-Blocking Web Browser",
    shortName: "Zero Browser",
    date: "December 2026",
    categories: ["Web & Desktop"],
    stack: [
      "Firefox / Gecko",
      "JavaScript (WebExtensions)",
      "Python",
      "Win32 PE Patching",
      "Node.js",
      "GitHub Actions",
    ],
    flow: ["Firefox/Gecko Base", "6-Layer Zero Shield", "CNAME & Redirect Guard", "Obsidian/Frost Chrome"],
    points: [
      "Cross-platform Firefox/Gecko-based desktop web browser engineered for 0 ads, 0 trackers, and 0 malicious redirects using patch-based Artifact Builds with automated Windows, macOS, and Linux GitHub Actions release packaging.",
      "Built-in privileged Zero Shield engine (v0.5.5) combining an indexed ABP/uBlock Origin network matcher, DNS CNAME uncloaking with TTL cache, HTTP 3xx & pop-under Redirect Guard (protecting OAuth/payment flows), JSON stream pruning via filterResponseData, allowlisted scriptlets, and an interactive Element Zapper.",
      "Custom Obsidian & Electric Blue / Arctic Frost browser chrome, Zero Stealth private windows, live-telemetry New Tab dashboard, 8-variant Zero Icon Pack, Win32 PE icon & VS_VERSION_INFO patching in Python, and 75 automated Node.js unit & packaging tests.",
    ],
    repo: "https://github.com/Zinolesky/zero-browser",
    image: "/images/zero-browser.jpg",
  },
  {
    id: "pos-system",
    title: "Prime Supermarket POS (v2.2) — Hybrid Offline-First Retail System",
    shortName: "Prime POS",
    date: "November 2026",
    categories: ["Backend & APIs", "Web & Desktop"],
    stack: [".NET 8 (C#)", "WPF (MVVM)", "ASP.NET Core", "EF Core 8", "SQLite (WAL)", "PostgreSQL", "Docker Compose"],
    flow: ["WPF Terminal + SQLite (WAL)", "Sub-15ms Auth + Hot Backups", "Outbox Sync + DLQ", "ASP.NET Core + PostgreSQL 16"],
    points: [
      "Enterprise offline-first retail POS terminal in .NET 8 and WPF (MVVM) with sub-15ms local authentication (Argon2id + Windows DPAPI), automated SQLite WAL hot backups, and an ASP.NET Core Minimal API + PostgreSQL 16 sync backend.",
      "Bidirectional Outbox cloud synchronization engine with idempotent sales/returns replication, exponential retry backoff, and a Dead-Letter Queue (DLQ) for per-item inspection and replay.",
      "Full supermarket cashier & back-office suite supporting GS1 variable-measure EAN-13 barcodes, wholesale tier pricing, customer loyalty & store credit wallets, CSV catalog import/export, raw ESC/POS thermal receipt spooling, and blind Z-Report shift reconciliation.",
    ],
    repo: "https://github.com/Zinolesky/pos-system",
    video: "/videos/prime-pos.mp4",
  },
  {
    id: "antispam",
    title: "HushLine — Distributed Anti-Spam Call Screening App",
    shortName: "HushLine",
    date: "October 2026",
    categories: ["Mobile", "Backend & APIs"],
    stack: ["React Native", "Kotlin", "JSI SQLite", "FastAPI", "Go", "Docker Compose"],
    flow: ["Kotlin CallScreeningService", "JSI SQLite (<1ms)", "FastAPI + Go", "Docker Compose"],
    points: [
      "Containerized microservices backend in Python FastAPI and Go, orchestrated with Docker Compose for horizontal scalability.",
      "Native Android call-screening modules in Kotlin bridged to a React Native frontend to intercept and evaluate caller metadata in real time.",
      "Sub-millisecond local caller reputation lookups on-device using JSI SQLite for high-speed offline querying.",
    ],
    repo: "https://github.com/Zinolesky/antispam",
    live: "https://antispam-docs.vercel.app",
    video: "/videos/hushline.mp4",
    orientation: "portrait",
    iconGradient: "from-emerald-500 to-teal-700",
    iconKey: "shield",
  },
  {
    id: "campus-nav",
    title: "Mobile Campus Navigation System (Final Year Project)",
    shortName: "Campus Nav",
    date: "June 2026",
    categories: ["Mobile", "Backend & APIs"],
    stack: ["React Native", "Django", "PostgreSQL", "PostGIS", "Google Maps API"],
    flow: ["React Native", "Google Maps API", "Django REST (<150ms)", "PostGIS (GiST)"],
    points: [
      "Full-stack mobile spatial application delivering venue discovery and turn-by-turn routing across Bowen University campus.",
      "PostgreSQL database with PostGIS GiST spatial indexing serving spatial search queries under 150ms average response time via Django REST endpoints.",
      "Real-time interactive mapping, custom venue markers, and polyline walking/driving paths integrated with Google Maps APIs.",
    ],
    repo: "https://github.com/Zinolesky/Bowen-Navigation",
    video: "/videos/campus-nav.mp4",
    orientation: "portrait",
    iconGradient: "from-sky-500 to-indigo-600",
    iconKey: "map",
  },
  {
    id: "chatflow",
    title: "ChatFlow — Video-First Social App",
    shortName: "ChatFlow",
    date: "November 2026",
    categories: ["Mobile", "Backend & APIs", "Web & Desktop"],
    stack: ["React Native (Expo)", "Reanimated & FlashList", "Next.js 16", "TypeScript", "Go", "Supabase (RLS & Realtime)"],
    flow: ["DM Chat Queue", "135° Bridge Handoff", "Go Context Recommender", "Supabase Realtime & Push"],
    points: [
      "Cross-platform social video platform spanning a React Native (Expo SDK 58, Expo Router, FlashList, Reanimated) mobile app and a Next.js 16 (App Router) split-pane web client sharing one Supabase PostgreSQL backend with 17 migrations, Row-Level Security (RLS), PL/pgSQL RPCs, and Realtime subscriptions.",
      "Hybrid DM-to-Flow Reel engine transitioning friend-shared DM playlists seamlessly into an infinite algorithmic discovery stream powered by a pure Go 1.22+ context-aware recommendation & feed-stitcher microservice (exponential time-decay affinities, hashtag/creator scoring, session deduplication, and race-tested Go suite).",
      "Inverted real-time Direct Messaging with swipe-to-reply, emoji reactions, story reply thumbnails, delivery/seen receipts, 24-hour Stories, Creation Studio with audio overlays, and database-triggered Expo push notifications via Supabase Edge Functions.",
    ],
    video: "/videos/chatflow.mp4",
    orientation: "portrait",
    iconGradient: "from-fuchsia-500 to-indigo-600",
    iconKey: "video",
  },
  {
    id: "tactical-whiteboard",
    title: "Flutter 2D Football Tactical Whiteboard",
    shortName: "Tactical 2D",
    date: "July 2026",
    categories: ["Mobile"],
    stack: ["Flutter", "Dart", "CustomPainter"],
    flow: ["Team & Kit Loader", "Drag & Drop Tokens", "CustomPainter (60 FPS)"],
    points: [
      "Interactive football strategy tool for real-time pitch drawing, authentic team formation modeling, and chalkboard tactic animation.",
      "Smooth 60 FPS graphics rendering via Flutter's CustomPainter API with custom gesture-handling and drag-and-drop player tokens.",
    ],
    video: "/videos/tactical-whiteboard.mp4",
    orientation: "landscape",
    iconGradient: "from-green-500 to-emerald-800",
    iconKey: "pitch",
  },
  {
    id: "pdfguru",
    title: "PDFGuru — Universal PDF Scraper & Form Filler (PWA)",
    shortName: "PDFGuru",
    date: "November 2026",
    categories: ["Backend & APIs", "Web & Desktop"],
    stack: [
      "React (Vite PWA)",
      "Tailwind CSS",
      "PDF.js",
      "FastAPI",
      "PyMuPDF",
      "Gemini API",
      "SQLModel",
      "Docker Compose",
    ],
    flow: ["PDF Scrape & OCR", "AcroForm + Gemini Vision", "Vector Geometry Snap", "Unicode PyMuPDF Stamp"],
    points: [
      "Full-stack Progressive Web App (React, VitePWA, Tailwind CSS, PDF.js) and containerized FastAPI backend that scrapes structured tables, sections, and key-values and auto-fills any uploaded PDF.",
      "4-stage universal Q→A detection pipeline combining PyMuPDF vector-geometry scraping, native AcroForm widget extraction, and Gemini Multimodal Vision (Interactions API with JSON Schema) snapped onto vector underlines, cells, and checkboxes—with a full offline fallback engine.",
      "Zero-drop auto-fit Unicode PDF stamper (DejaVuSans), NumPy signature processing, interactive PDF.js visual Q→A template mapper, reusable saved data profiles, and automated pytest + ruff CI.",
    ],
    repo: "https://github.com/Zinolesky/PDFGuru",
    live: "https://pdfguru-liart.vercel.app",
  },
  {
    id: "road-to-python",
    title: "The Road to Python — Interactive Curriculum Platform",
    date: "October 2026",
    categories: ["Backend & APIs", "Web & Desktop"],
    stack: ["Python", "Django", "Vercel"],
    flow: ["Django Backend", "9-Phase Curriculum", "Vercel Deployment"],
    points: [
      "Centralized full-stack web platform hosting a structured 9-phase Python programming roadmap and multimedia video curriculum.",
      "Configured cloud production environment and automated deployment pipeline on Vercel.",
    ],
    repo: "https://github.com/Zinolesky/the-road-to-python",
    live: "https://the-road-to-python.vercel.app",
  },
  {
    id: "nero-stream",
    title: "Nero Stream",
    date: "October 2026",
    categories: ["Web & Desktop"],
    stack: ["JavaScript", "Vercel"],
    points: ["Custom movie streaming web application with video embed aggregation and responsive playback UI."],
    repo: "https://github.com/Zinolesky/Nero-Stream",
    live: "https://nero-stream.vercel.app",
  },
  {
    id: "prime-legacy",
    title: "Prime Legacy Power Website",
    date: "July 2026",
    categories: ["Web & Desktop"],
    stack: ["Astro", "Vercel"],
    points: ["Fast static business website built with Astro and deployed on Vercel."],
    live: "https://prime-legacy-power-website.vercel.app",
  },
  {
    id: "file-sorter",
    title: "Automated File Management & Sorting System",
    date: "January 2026",
    categories: ["Backend & APIs", "Web & Desktop"],
    stack: ["Python", "os", "shutil", "Windows Task Scheduler"],
    points: [
      "Filters files by extension, applies creation-timestamp metadata to renames, and routes assets into structured subfolders, cutting manual sorting overhead by 90%.",
      "Runs automatically at system log-on via Windows Task Scheduler.",
    ],
    repo: "https://github.com/Zinolesky/Automated-Scripts",
  },
  {
    id: "pyqt5-apps",
    title: "PyQt5 Desktop Applications",
    date: "September 2025",
    categories: ["Web & Desktop"],
    stack: ["Python", "PyQt5", "pytest"],
    points: [
      "Modular desktop weather application and unit conversion utility with custom event handling and responsive layouts.",
      "Automated unit test suite using pytest to validate conversion calculations and prevent UI state crashes.",
    ],
  },
];
