# Efezino Taigbenu — Portfolio

**Live Portfolio:** [https://portfolio-mu-one-44if166tzl.vercel.app/](https://portfolio-mu-one-44if166tzl.vercel.app/)

I am a B.Sc. Computer Science graduate specializing in backend development and mobile app engineering. I enjoy building robust offline-first systems, containerized microservices, spatial databases, and intuitive mobile user experiences.

## Technical Skills

My core expertise spans **Python** (FastAPI, Django), **.NET 8** (C#, ASP.NET Core, EF Core 8, WPF MVVM), **Go**, **Next.js**, and **Supabase**, complemented by cross-platform mobile development with **React Native (Expo)**, **Kotlin**, and **Flutter**, plus **Docker** and **GitHub Actions** CI/CD.

## Selected Projects

### Zero Browser — Privacy-First Ad-Blocking Web Browser
A cross-platform Firefox/Gecko-based desktop web browser engineered for 0 ads, 0 trackers, and 0 malicious redirects using patch-based Artifact Builds and automated Windows/macOS/Linux GitHub Actions releases. Ships with the built-in privileged **Zero Shield v0.5.5** engine (indexed ABP/uBlock Origin network matcher, DNS CNAME uncloaking, HTTP 3xx & pop-under Redirect Guard, `filterResponseData` JSON stream pruning, scriptlets, and interactive Element Zapper), Obsidian & Electric Blue / Arctic Frost chrome, Zero Stealth private windows, custom Win32 PE icon & `VS_VERSION_INFO` patching, and 75 automated Node.js unit & packaging tests.
- **Repository:** [github.com/Zinolesky/zero-browser](https://github.com/Zinolesky/zero-browser)

### Prime Supermarket POS (v2.2) — Hybrid Offline-First Retail System
An enterprise offline-first retail POS terminal and cloud synchronization backend built with .NET 8, WPF (MVVM), SQLite (WAL mode), ASP.NET Core Minimal APIs, EF Core 8, and PostgreSQL 16. Features sub-15ms local authentication (Argon2id + Windows DPAPI), automated SQLite hot backups, bidirectional Outbox cloud sync with Dead-Letter Queue, GS1 variable-measure EAN-13 barcode parsing, wholesale tier pricing, loyalty & store credit wallets, CSV import/export, and raw ESC/POS receipt spooling.
- **Repository:** [github.com/Zinolesky/pos-system](https://github.com/Zinolesky/pos-system)

### HushLine — Distributed Anti-Spam Call Screening App
A cross-platform anti-spam call screening application for Android (`CallScreeningService` in Kotlin + React Native UI), utilizing a containerized FastAPI and Go backend with sub-millisecond JSI SQLite on-device reputation lookups.
- **Repository:** [github.com/Zinolesky/antispam](https://github.com/Zinolesky/antispam)
- **Live Legal & Telemetry Portal:** [antispam-docs.vercel.app](https://antispam-docs.vercel.app)

### Mobile Campus Navigation System (Final Year Project)
Full-stack mobile spatial application delivering venue discovery and turn-by-turn routing across Bowen University campus using React Native, Django REST Framework, PostgreSQL + PostGIS (GiST spatial indexing under 150ms), and Google Maps APIs.
- **Repository:** [github.com/Zinolesky/Bowen-Navigation](https://github.com/Zinolesky/Bowen-Navigation)

### PDFGuru — Universal PDF Scraper & Form Filler (PWA)
Full-stack Progressive Web App (React, VitePWA, Tailwind CSS, PDF.js) and containerized FastAPI backend featuring a 4-stage universal Q→A detection pipeline (PyMuPDF vector-geometry scraping & OCR, native AcroForm widget extraction, Gemini Multimodal Vision via Interactions API with geometry snapping, and offline fallback) plus zero-drop Unicode PDF stamping (`DejaVuSans`) and NumPy signature processing.
- **Repository:** [github.com/Zinolesky/PDFGuru](https://github.com/Zinolesky/PDFGuru)
- **Live Site:** [pdfguru-liart.vercel.app](https://pdfguru-liart.vercel.app)

### ChatFlow — Video-First Social App
A cross-platform social video application spanning a **React Native** (Expo SDK 58, Expo Router, FlashList, Reanimated) mobile app and a **Next.js 16** (App Router) split-pane web client sharing one **Supabase** PostgreSQL backend (17 migrations, Row-Level Security / RLS, PL/pgSQL RPCs, Realtime channels, and Edge Functions for Expo push notifications). Pairs a hybrid DM-to-Flow Reel engine with a pure **Go 1.22+** context-aware recommendation and feed-stitcher microservice featuring exponential time-decay affinities, session deduplication, and race-tested concurrency.

### Flutter 2D Football Tactical Whiteboard
Interactive 60 FPS football strategy and tactical pitch drawing application built with Flutter, Dart, and `CustomPainter`.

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
