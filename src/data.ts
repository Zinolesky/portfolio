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
    "Hono",
    "Node.js",
    "Flask",
    "REST APIs",
    "Microservices",
    "WPF (MVVM)",
  ],
  "Mobile & Web": [
    "React Native (Expo)",
    "Reanimated & FlashList",
    "Jetpack Compose",
    "GeckoView (Kotlin)",
    "Flutter (CustomPainter)",
    "Next.js",
    "React (Vite PWA)",
    "WebExtensions (Gecko)",
    "PDF.js",
  ],
  "Data & Spatial": [
    "PostgreSQL 16",
    "PostGIS (GiST)",
    "Supabase (Realtime, Auth, RLS)",
    "Redis",
    "SQLite (WAL)",
    "JSI SQLite",
    "IndexedDB",
  ],
  "Cloud, DevOps & Testing": [
    "Docker",
    "Docker Compose",
    "Vercel Services & Blob",
    "GitHub Actions CI/CD",
    "Nginx",
    "Railway",
    "pytest",
    "Vitest",
    "Go Test (-race)",
    "Node Test",
    "Ruff",
    "Git",
  ],
  "AI, Security & Systems": [
    "Gemini Multimodal API",
    "PyTorch Geometric (GNN)",
    "PyMuPDF",
    "Tesseract OCR",
    "LibreOffice Headless",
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
    title: "Zero Browser — Privacy-First Desktop & Android Web Browser",
    shortName: "Zero Browser",
    date: "December 2026",
    categories: ["Web & Desktop", "Mobile"],
    stack: [
      "Firefox / Gecko",
      "GeckoView (Kotlin)",
      "Jetpack Compose",
      "JavaScript (WebExtensions)",
      "Python",
      "GitHub Actions",
    ],
    flow: ["Gecko & GeckoView", "Zero Shield v0.6.0", "CNAME & Redirect Guard", "Desktop + Android UI"],
    points: [
      "Cross-platform Firefox/Gecko desktop browser (Windows, macOS, Linux via patch-based Artifact Builds) and native Android browser built with Kotlin, Jetpack Compose (Material 3), and Mozilla GeckoView, packaged with automated GitHub Actions releases.",
      "Built-in privileged Zero Shield v0.6.0 engine featuring a fail-closed ABP/uBO matcher ($popup/$popunder/$badfilter), DNS CNAME uncloaking with $cname unbreak rules, All-Frames Subframe Redirect & Pop-under Guard (with OAuth/CAPTCHA exemptions), JSON stream pruning via filterResponseData, and an interactive Element Zapper.",
      "Obsidian & Electric Blue / Arctic Frost chrome, Zero Stealth private mode, 8-variant Zero Icon Pack, Win32 PE icon & VS_VERSION_INFO patching in Python, Android shared native port (zero_shield_mobile), Chrome-style session resume, Pause/Resume downloads with accurate MIME handling & bidirectional tab-swipe gestures, and 92 passing Node.js + Android JUnit unit tests.",
    ],
    image: "/images/zero-browser.jpg",
  },
  {
    id: "pdfguru",
    title: "PDFGuru — Universal PDF Suite & AI Form Filler (PWA)",
    shortName: "PDFGuru",
    date: "December 2026",
    categories: ["Backend & APIs", "Web & Desktop"],
    stack: [
      "React (Vite PWA)",
      "Hono (TypeScript)",
      "Vercel Blob",
      "PDF.js",
      "FastAPI",
      "PyMuPDF",
      "Gemini Vision API",
      "LibreOffice & OCR",
      "Docker",
    ],
    flow: ["React PWA + IndexedDB", "Hono OIDC Blob Service", "FastAPI + Gemini Vision", "Fill / Edit / Organize / Convert"],
    points: [
      "Full-stack 4-tab PDF suite (Fill, Edit, Organize, Convert) deployed on Vercel Services: Vite React PWA with IndexedDB self-healing template caching, a Hono TypeScript service for OIDC presigned Vercel Blob uploads, and a portable Cloud Run-ready FastAPI Docker Container Function.",
      "4-stage universal Q→A form-filling pipeline combining PyMuPDF vector-geometry scraping & Tesseract OCR, native AcroForm extraction, 2-tier Gemini Multimodal Vision (Interactions API + JSON Schema) snapped onto underlines/comb-boxes, digit-safe fuzzy checkbox matching, zero-drop Unicode stamping (DejaVuSans), and stateless fallback generation.",
      "Built-in visual PDF editor (Quick Text Replace, true redaction, compress, protect/unlock, flatten), 100% browser-side page organizer/merger/splitter, bidirectional Office/Image/OCR converter (LibreOffice headless, pdf2docx, python-docx/pptx, openpyxl), full Dark Mode across all 4 tabs with always-on preview zoom and persistent text size presets, and 10 pytest regression test suites.",
    ],
    repo: "https://github.com/Zinolesky/PDFGuru",
    live: "https://pdfguru-liart.vercel.app",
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
    date: "November 2026",
    categories: ["Mobile", "Backend & APIs"],
    stack: ["React Native", "Kotlin", "JSI SQLite", "FastAPI", "Go", "PostgreSQL", "Redis", "Docker Compose"],
    flow: ["Kotlin CallScreeningService", "JSI SQLite (<1ms)", "FastAPI + Go Sync", "PostgreSQL + Redis"],
    points: [
      "Containerized microservices backend combining Python FastAPI (auth, reports, admin) and a Go delta-sync service backed by PostgreSQL, Redis, and Nginx via Docker Compose.",
      "Native Android call-screening modules in Kotlin (CallScreeningService) bridged to a React Native UI to intercept and evaluate caller metadata in real time.",
      "Sub-millisecond on-device caller reputation lookups using JSI SQLite, Bloom filters, custom prefix rules, and Google Play release configuration (v1.0.1).",
    ],
    repo: "https://github.com/Zinolesky/antispam",
    live: "https://antispam-docs.vercel.app",
    video: "/videos/hushline.mp4",
    orientation: "portrait",
    iconGradient: "from-emerald-500 to-teal-700",
    iconKey: "shield",
  },
  {
    id: "chatflow",
    title: "ChatFlow — Video-First Social App",
    shortName: "ChatFlow",
    date: "December 2026",
    categories: ["Mobile", "Backend & APIs", "Web & Desktop"],
    stack: ["React Native (Expo)", "Reanimated & FlashList", "Next.js 16", "TypeScript", "Go", "Supabase (RLS & Realtime)"],
    flow: ["DM Chat Queue", "135° Bridge Handoff", "Go Context Recommender", "Supabase Realtime & Push"],
    points: [
      "Cross-platform social video platform spanning a React Native (Expo SDK 58, Expo Router, FlashList, Reanimated) mobile app and a Next.js 16 (App Router) split-pane web client live on Vercel, sharing one Supabase PostgreSQL backend with 23 migrations (voice notes, private DM attachments, OAuth profile sync, and persistent last-seen presence), Row-Level Security (RLS), PL/pgSQL RPCs, and Realtime channels.",
      "Hybrid DM-to-Flow Reel engine transitioning friend-shared DM playlists seamlessly into an infinite algorithmic discovery stream powered by a pure Go 1.22+ context-aware recommendation microservice (exponential time-decay affinities, session deduplication, and race-tested Go suite) alongside a 3-job GitHub Actions CI pipeline (58 Vitest web tests, TypeScript check, and Go race tests).",
      "WhatsApp-style real-time Direct Messaging with live online/typing/last-seen presence, waveform voice notes, 15 MB private DM attachments, collapsible highlighted in-chat search, a 3-tab Emoji/Stickers/GIFs picker (1,914 Unicode emojis + custom SVG packs), 24h Stories, Google Sign-In, one-click sandboxed Demo Account, and Expo push notifications via Supabase Edge Functions.",
    ],
    live: "https://chat-flow-self.vercel.app",
    video: "/videos/chatflow.mp4",
    orientation: "portrait",
    iconGradient: "from-fuchsia-500 to-indigo-600",
    iconKey: "video",
  },
  {
    id: "tactical-whiteboard",
    title: "Football Tactical Whiteboard & Reactive GNN Engine",
    shortName: "Tactical 2D",
    date: "December 2026",
    categories: ["Mobile", "Web & Desktop"],
    stack: ["Flutter", "Dart", "CustomPainter", "PyTorch Geometric (GNN)", "GitHub Actions"],
    flow: ["SkillCorner GNN (PyTorch)", "MBN2 Replay & 3D SAOT", "CustomPainter (60 FPS)", "Multi-Platform CI/CD"],
    points: [
      "60 FPS interactive Flutter (CustomPainter) football strategy & match-replay studio featuring 3D broadcast projection, humanoid SAOT renderer with Law 11 VAR offside detection, MBN2 binary match replay subsystem, IFAB kick-off formations, league rosters with kinematic profiles, 3-state Goalkeeper rules, and Web-safe PWA recording exports.",
      "Embedded on-device Reactive GNN engine trained via a modular PyTorch + PyTorch Geometric (GATv2Conv + BiGRU) pipeline on SkillCorner 10 Hz broadcast tracking data, optimized with canonical priorSlot heads, baseline caching, incremental encoding, and zero-allocation inference buffers.",
      "Automated multi-platform GitHub Actions CI/CD building Android (APK/AAB), Web, Windows, Linux, macOS, and iOS artifacts backed by 84 passing Flutter unit, widget, GNN, VAR, and web-recording tests.",
    ],
    live: "https://football-analysis-tau.vercel.app",
    video: "/videos/tactical-whiteboard.mp4",
    orientation: "landscape",
    iconGradient: "from-green-500 to-emerald-800",
    iconKey: "pitch",
  },
  {
    id: "campus-nav",
    title: "Bowen Navigation — Mobile Campus Navigation System",
    shortName: "Campus Nav",
    date: "June – December 2026",
    categories: ["Mobile", "Backend & APIs"],
    stack: ["React Native (Expo)", "TypeScript", "Django REST", "PostgreSQL / PostGIS", "Redis", "Google Maps API", "Docker"],
    flow: ["Expo + Offline A* Router", "Google Maps & SOS", "Django REST + Redis", "PostGIS (GiST <150ms)"],
    points: [
      "Full-stack campus navigation platform for Bowen University (Expo SDK 58 + Django REST + GeoDjango) delivering venue discovery, mode-aware A* campus routing over 33 mapped pathways & 38 POIs, 1-tap Campus SOS emergency routing, Expo Speech voice guidance, and offline disk caching with an on-device TypeScript A* fallback.",
      "PostgreSQL + PostGIS (GiST spatial indexing) and Redis-cached multi-worker Gunicorn backend serving spatial search queries under 150ms with JWT auth, OpenAPI 3.0 schema, GDAL/KML ingestion, and a hardened Caddy/Docker Compose production stack verified by GitHub Actions CI.",
      "Interactive Google Maps UI with custom venue markers, saved bookmarks, MRU recents, native POI deep-link sharing, and Light/Dark/System themes.",
    ],
    video: "/videos/campus-nav.mp4",
    orientation: "portrait",
    iconGradient: "from-sky-500 to-indigo-600",
    iconKey: "map",
  },
  {
    id: "road-to-python",
    title: "The Road to Python — Interactive Curriculum Platform",
    date: "October 2026",
    categories: ["Backend & APIs", "Web & Desktop"],
    stack: ["Python", "Django 5.1+", "Vercel"],
    flow: ["Django Backend", "9-Phase Curriculum", "Vercel Deployment"],
    points: [
      "Centralized full-stack web platform hosting a structured 9-phase Python programming roadmap with podcasts, cheatsheets, and multimedia video lessons.",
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
    stack: ["React", "Vite", "TMDB API", "Capacitor (Android)", "Electron", "Vercel"],
    points: [
      "Cross-platform movie & TV embed aggregator (Web, Electron desktop with @ghostery/adblocker-electron, and Capacitor Android) powered by the TMDB API with multi-server fallback, iframe sandboxing, and responsive playback UI.",
    ],
    repo: "https://github.com/Zinolesky/Nero-Stream",
    live: "https://nero-stream.vercel.app",
  },
  {
    id: "prime-legacy",
    title: "Prime Legacy Power Website",
    date: "July 2026",
    categories: ["Web & Desktop"],
    stack: ["Astro", "TypeScript", "Vercel"],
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
