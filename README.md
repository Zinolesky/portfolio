# Efezino Taigbenu — Portfolio

**Live Portfolio:** [https://portfolio-mu-one-44if166tzl.vercel.app/](https://portfolio-mu-one-44if166tzl.vercel.app/)

I am a B.Sc. Computer Science graduate specializing in backend development and mobile app engineering. I enjoy building robust offline-first systems, containerized microservices, spatial databases, and intuitive mobile user experiences.

## Technical Skills

My core expertise spans **Python** (FastAPI, Django), **.NET 8** (C#, ASP.NET Core, EF Core 8, WPF MVVM), **Go**, **Next.js**, **Hono**, **Supabase**, and **Redis**, complemented by cross-platform mobile development with **React Native (Expo)**, **Kotlin (Jetpack Compose, GeckoView)**, and **Flutter**, plus **PyTorch Geometric**, **Docker**, and **GitHub Actions** CI/CD.

## Selected Projects

### Zero Browser — Privacy-First Desktop & Android Web Browser
A cross-platform Firefox/Gecko desktop web browser (Windows, macOS, Linux via patch-based Artifact Builds) and native Android browser built with **Kotlin**, **Jetpack Compose (Material 3)**, and **Mozilla GeckoView**, packaged with automated GitHub Actions releases. Ships with the built-in privileged **Zero Shield v0.6.0** engine (fail-closed ABP/uBO matcher with `$popup`/`$popunder`/`$badfilter`, DNS CNAME uncloaking with `$cname` unbreak rules, All-Frames Subframe Redirect & Pop-under Guard, `filterResponseData` JSON stream pruning, and interactive Element Zapper), Obsidian & Electric Blue / Arctic Frost chrome, Zero Stealth private mode, 8-variant Zero Icon Pack, custom Win32 PE icon & `VS_VERSION_INFO` patching, Android MediaStore streaming downloads, and 92 passing Node.js & Android JUnit tests.
- **Repository:** [github.com/Zinolesky/zero-browser](https://github.com/Zinolesky/zero-browser)

### PDFGuru — Universal PDF Suite & AI Form Filler (PWA)
Full-stack 4-tab PDF suite (**Fill | Edit | Organize | Convert**) deployed on **Vercel Services** combining a Vite React PWA (with IndexedDB self-healing template caching), a **Hono** (TypeScript) OIDC presigned **Vercel Blob** service, and a Cloud Run-ready **FastAPI** Docker Container Function. Features a 4-stage universal Q→A form-filling pipeline (PyMuPDF vector-geometry scraping & Tesseract OCR, native AcroForm extraction, 2-tier Gemini Multimodal Vision with underline/comb-box snapping, digit-safe fuzzy checkbox matching, zero-drop `DejaVuSans` Unicode stamping, and stateless fallback), visual PDF editing/redaction, browser-side page organization, bidirectional Office/Image/OCR conversion (LibreOffice headless, `pdf2docx`, `python-docx`/`pptx`, `openpyxl`), and 10 `pytest` regression suites.
- **Repository:** [github.com/Zinolesky/PDFGuru](https://github.com/Zinolesky/PDFGuru)
- **Live Site:** [pdfguru-liart.vercel.app](https://pdfguru-liart.vercel.app)

### Prime Supermarket POS (v2.2) — Hybrid Offline-First Retail System
An enterprise offline-first retail POS terminal and cloud synchronization backend built with .NET 8, WPF (MVVM), SQLite (WAL mode), ASP.NET Core Minimal APIs, EF Core 8, and PostgreSQL 16. Features sub-15ms local authentication (Argon2id + Windows DPAPI), automated SQLite hot backups, bidirectional Outbox cloud sync with Dead-Letter Queue, GS1 variable-measure EAN-13 barcode parsing, wholesale tier pricing, loyalty & store credit wallets, CSV import/export, and raw ESC/POS receipt spooling.
- **Repository:** [github.com/Zinolesky/pos-system](https://github.com/Zinolesky/pos-system)

### HushLine — Distributed Anti-Spam Call Screening App
A cross-platform anti-spam call screening application for Android (`CallScreeningService` in Kotlin + React Native UI) utilizing Bloom filters, custom prefix rules, and sub-millisecond JSI SQLite on-device lookups, backed by containerized FastAPI, Go delta-sync, PostgreSQL, Redis, and Nginx microservices.
- **Repository:** [github.com/Zinolesky/antispam](https://github.com/Zinolesky/antispam)
- **Live Legal & Telemetry Portal:** [antispam-docs.vercel.app](https://antispam-docs.vercel.app)

### ChatFlow — Video-First Social App
A cross-platform social video application spanning a **React Native** (Expo SDK 58, Expo Router, FlashList, Reanimated) mobile app and a **Next.js 16** (App Router) split-pane web client sharing one **Supabase** PostgreSQL backend (17 migrations, Row-Level Security / RLS, PL/pgSQL RPCs, Realtime channels, and Edge Functions for Expo push notifications). Pairs a hybrid DM-to-Flow Reel engine with a pure **Go 1.22+** context-aware recommendation and feed-stitcher microservice featuring exponential time-decay affinities, session deduplication, and race-tested concurrency.

### Football Tactical Whiteboard & Reactive GNN Engine
Interactive 60 FPS **Flutter** (`CustomPainter`) football strategy and animation tool featuring IFAB kick-off formations, real league rosters, 3-state Goalkeeper logic, and an embedded **Reactive GNN Engine** trained via PyTorch & **PyTorch Geometric** (`GATv2Conv` + BiGRU) on SkillCorner 10 Hz broadcast tracking data with zero-allocation inference buffers. Includes multi-platform GitHub Actions CI/CD (Android APK/AAB, Web, Windows, Linux, macOS, iOS) and 16 Flutter tests.

### Mobile Campus Navigation System (Final Year Project)
Full-stack mobile spatial application delivering venue discovery and turn-by-turn routing across Bowen University campus using React Native, Django REST Framework, PostgreSQL + PostGIS (GiST spatial indexing under 150ms), and Google Maps APIs.
- **Repository:** [github.com/Zinolesky/Final-Year-Project](https://github.com/Zinolesky/Final-Year-Project)

### The Road to Python — Interactive Curriculum Platform
Full-stack Django learning platform hosting a 9-phase Python programming roadmap deployed on Vercel.
- **Repository:** [github.com/Zinolesky/the-road-to-python](https://github.com/Zinolesky/the-road-to-python)
- **Live Site:** [the-road-to-python.vercel.app](https://the-road-to-python.vercel.app)

### Nero Stream
A custom movie and TV series streaming web application utilizing multi-server video embed aggregation and responsive playback UI.
- **Repository:** [github.com/Zinolesky/Nero-Stream](https://github.com/Zinolesky/Nero-Stream)
- **Live Site:** [nero-stream.vercel.app](https://nero-stream.vercel.app)

### Prime Legacy Power Website
A fast static business website built with Astro and deployed on Vercel.
- **Live Site:** [prime-legacy-power-website.vercel.app](https://prime-legacy-power-website.vercel.app)
