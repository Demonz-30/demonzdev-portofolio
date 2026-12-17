import { assetPath } from "@/lib/paths";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectMedia {
  cover: string;
  coverWebp?: string;
  mobileMockups?: string[];
  desktopMockups?: string[];
  banner?: string;
  dashboardPreview?: string;
  aspectRatio?: string;
  orientation?: "landscape" | "portrait" | "square";
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  solution: string;
  architecture?: string;
  keyFeatures: string[];
  features: string[]; // Preserved for backwards compatibility with existing UI
  product?: string;   // Preserved for backwards compatibility
  design?: string;    // Preserved for backwards compatibility
  development?: string; // Preserved for backwards compatibility
  technology?: string;  // Preserved for backwards compatibility
  technologies?: {
    frontend?: string[];
    backend?: string[];
    mobile?: string[];
    infrastructure?: string[];
    ai?: string[];
  };
  metrics?: ProjectMetric[];
  challengesSolved?: string;
  status: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  category:
    | "mobile-app"
    | "web-platform"
    | "ai-system"
    | "brand-business"
    | "creative-direction";
  featured: boolean;
  year: string;
  status:
    | "Production Ready"
    | "Active Development"
    | "Shipped"
    | "Concept"
    | "Functional Prototype"
    | "Hackathon Submission / Working Demo"
    | "Hackathon Submission Candidate — Static-Pass (Physical NAS Testing Pending)"
    | "Advanced Functional Prototype"
    | "Live Showcase";
  accentColor?: string;
  accent?: string;     // Preserved for backwards compatibility
  isApp?: boolean;     // Preserved for backwards compatibility
  focus: string[];     // Preserved for backwards compatibility
  stack: string[];
  media: ProjectMedia;
  links?: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  caseStudy?: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    id: "kitchen-ledger",
    title: "KITCHEN LEDGER",
    subtitle: "Offline-First Dormitory POS & Inventory System",
    tagline: "Offline-First Dormitory POS & Inventory System",
    description: "Specialized offline-first accounting, point-of-sale, and inventory management application prototype engineered for the dormitory kitchen of Pondok Multimedia Munzalan Indonesia (PMMI). Features client-side localStorage transactions, Capacitor filesystem receipt persistence, and PDF invoice generation.",
    category: "mobile-app",
    featured: true,
    year: "2026",
    status: "Functional Prototype",
    accentColor: "#10b981",
    accent: "#10b981",
    isApp: true,
    focus: ["Offline-First Systems", "Mobile Engineering", "Local Persistence", "Operational Utility"],
    stack: ["React 19", "Capacitor 8", "Filesystem API", "TypeScript", "Tailwind CSS"],
    media: {
      cover: assetPath("/assets/projects/kitchen-ledger-hero.svg"),
      dashboardPreview: assetPath("/assets/projects/kitchen-ledger-hero.svg"),
      aspectRatio: "16/10",
      orientation: "landscape",
      desktopMockups: [
        assetPath("/assets/projects/kitchen-ledger-hero.svg")
      ]
    },
    caseStudy: {
      overview: "Kitchen Ledger is an operational offline-first mobile accounting and kitchen ledger application prototype engineered specifically for the internal dormitory kitchen of Pondok Multimedia Munzalan Indonesia (PMMI).",
      problem: "Dormitory kitchen transactions and raw ingredient purchases occurred in areas with intermittent or zero internet connectivity. Paper logs led to calculation discrepancies, inventory waste, and delayed expense reporting.",
      solution: "A hybrid mobile application prototype utilizing Capacitor 8 and client-side localStorage for immediate data persistence, with @capacitor/filesystem storing receipt photos locally and jsPDF generating printable invoice documents without requiring continuous cloud connectivity.",
      product: "An operational internal utility prototype featuring POS order recording, raw material stock tracking, expense categorization, and daily reconciliation reports.",
      design: "High-contrast dark UI optimized for rapid touch interaction in kitchen environments, featuring large numerical keys and glanceable financial totals.",
      development: "Engineered with React 19, TypeScript, Capacitor 8 runtime, localStorage state synchronization, and native filesystem photo caching.",
      technology: "React 19, Capacitor 8, Capacitor Filesystem, TypeScript, Tailwind CSS, Local Storage, jsPDF.",
      architecture: "Local-first client architecture operating over localStorage state and native filesystem photo storage, with exportable JSZip backup archives.",
      keyFeatures: [
        "Zero-latency Offline Transaction Logging",
        "Dormitory Meal & Raw Ingredient Inventory",
        "Daily Cash Balance & Expense Reconciliation",
        "Client-side PDF Invoice Generation",
        "Local Filesystem Receipt Photo Persistence"
      ],
      features: [
        "Zero-latency Offline Transaction Logging",
        "Dormitory Meal & Raw Ingredient Inventory",
        "Daily Cash Balance & Expense Reconciliation",
        "Client-side PDF Invoice Generation",
        "Local Filesystem Receipt Photo Persistence"
      ],
      technologies: {
        mobile: ["Capacitor 8", "React 19", "TypeScript"],
        backend: ["LocalStorage", "@capacitor/filesystem", "jsPDF"]
      },
      status: "Functional Prototype"
    }
  },
  {
    id: "signallens",
    title: "SIGNALLENS",
    subtitle: "Indonesian Market Financial Intelligence & Sentiment Engine",
    tagline: "Indonesian Market Financial Intelligence & Sentiment Engine",
    description: "Financial analysis platform and agentic investigation system engineered as a competition submission for the Sectors AI Hackathon 2026. Audits Indonesian IDX listed companies through deep quantitative metrics and real-time sentiment extraction.",
    category: "web-platform",
    featured: true,
    year: "2026",
    status: "Hackathon Submission / Working Demo",
    accentColor: "#3b82f6",
    accent: "#3b82f6",
    isApp: false,
    focus: ["Financial Intelligence", "AI Agents", "Next.js 15", "Quantitative Analysis"],
    stack: ["Next.js 15", "React 19", "TypeScript", "Sectors API", "OpenAI API", "Tailwind CSS"],
    media: {
      cover: assetPath("/assets/projects/signallens-hero.svg"),
      dashboardPreview: assetPath("/assets/projects/signallens-hero.svg"),
      aspectRatio: "16/10",
      orientation: "landscape",
      desktopMockups: [
        assetPath("/assets/projects/signallens-hero.svg")
      ]
    },
    links: {
      github: "https://github.com/Demonz-30/signallens"
    },
    caseStudy: {
      overview: "SignalLens is a specialized market intelligence platform engineered as a competition submission for the Sectors AI Hackathon 2026, combining real-time IDX sector performance metrics with structured AI sentiment evaluation.",
      problem: "Retail investors and researchers struggle to synthesize disparate financial reports, quarterly filings, and corporate sentiment across hundreds of IDX listed equities.",
      solution: "An automated evidence-first investigation pipeline that connects directly to the Sectors Financial API, ingesting balance sheet ratios and evaluating corporate sentiment with LLM reasoning.",
      product: "A working hackathon demo featuring sector anomaly detection, company deep-dives, and automated falsification checks against market hype.",
      design: "Terminal-grade dark aesthetic emphasizing data legibility, responsive charts, and dense financial indicators.",
      development: "Built with Next.js 15 App Router, React 19, TypeScript, and server-side API integration caching Sectors API endpoints for low-latency queries.",
      technology: "Next.js 15, React 19, TypeScript, Sectors API, OpenAI API, Tailwind CSS.",
      architecture: "Server-side data orchestration pipeline caching financial metrics and streaming AI analysis directly to client views.",
      keyFeatures: [
        "Sectors Financial API Realtime Ingestion",
        "IDX Equity Financial Ratio Comparison",
        "Automated Narrative & Sentiment Extraction",
        "Outlier & Anomaly Detection Pipeline",
        "Evidence-first Financial Synthesis"
      ],
      features: [
        "Sectors Financial API Realtime Ingestion",
        "IDX Equity Financial Ratio Comparison",
        "Automated Narrative & Sentiment Extraction",
        "Outlier & Anomaly Detection Pipeline",
        "Evidence-first Financial Synthesis"
      ],
      technologies: {
        frontend: ["Next.js 15", "React 19", "Tailwind CSS"],
        backend: ["Sectors API", "OpenAI API", "TypeScript Server Actions"]
      },
      status: "Hackathon Submission / Working Demo"
    }
  },
  {
    id: "xemon-voice-command",
    title: "XEMON VOICE COMMAND",
    subtitle: "System-Level Android Voice Automation Assistant",
    tagline: "System-Level Android Voice Automation Assistant",
    description: "Advanced system-level Android voice automation assistant prototype featuring an overlay floating service, speech recognition, and Python NLP task processing for hands-free device management.",
    category: "ai-system",
    featured: false,
    year: "2026",
    status: "Advanced Functional Prototype",
    accentColor: "#8b5cf6",
    accent: "#8b5cf6",
    isApp: true,
    focus: ["System Automation", "Android Service", "Voice AI", "Python NLP"],
    stack: ["Android Kotlin", "Foreground Service", "Accessibility API", "Python NLP", "WebSockets"],
    media: {
      cover: assetPath("/assets/projects/hyperassist-dashboard.jpeg"),
      dashboardPreview: assetPath("/assets/projects/hyperassist-dashboard.jpeg"),
      aspectRatio: "16/10",
      orientation: "landscape"
    },
    caseStudy: {
      overview: "Xemon Voice Command is an advanced functional Android prototype engineered to enable hands-free voice command execution over device functions using an active floating bubble interface.",
      problem: "Standard mobile voice assistants often require cloud lock-in, have high latency, and lack deep integration with local developer automation scripts.",
      solution: "A native Kotlin foreground service featuring an accessible overlay window, connected via local WebSockets to a lightweight Python NLP server for custom intent classification.",
      product: "A verified system automation prototype that operates over any Android app, capturing voice inputs and translating them into direct system actions via AccessibilityService.",
      design: "Minimal floating bubble UI designed to minimize screen occlusion while giving immediate visual feedback during audio capture.",
      development: "Developed using Android Kotlin, AccessibilityService APIs, and background Foreground Service life-cycle management.",
      technology: "Android Kotlin, AccessibilityService, Foreground Service, Python NLP, SpeechRecognition.",
      architecture: "Client-server bridge between Android Kotlin Native Service and local Python NLP processing daemon.",
      keyFeatures: [
        "Persistent Overlay Floating Bubble",
        "Low-latency Speech Recognition Pipeline",
        "Accessibility API Action Injection",
        "Custom Python Intent Parsing Bridge",
        "Configurable System Automation Shortcuts"
      ],
      features: [
        "Persistent Overlay Floating Bubble",
        "Low-latency Speech Recognition Pipeline",
        "Accessibility API Action Injection",
        "Custom Python Intent Parsing Bridge",
        "Configurable System Automation Shortcuts"
      ],
      technologies: {
        mobile: ["Android Kotlin", "AccessibilityService"],
        backend: ["Python NLP", "WebSockets"]
      },
      status: "Advanced Functional Prototype"
    }
  },
  {
    id: "finora",
    title: "FINORA",
    subtitle: "Personal Finance & Wealth Architecture Platform",
    tagline: "Personal Finance & Wealth Architecture Platform",
    description: "Personal financial planning and wealth management system featuring Product Requirement Documentation (PRD v1.0), high-fidelity UX wireframes, and cross-platform Flutter prototypes.",
    category: "mobile-app",
    featured: false,
    year: "2026",
    status: "Concept",
    accentColor: "#21e0ad",
    accent: "#21e0ad",
    isApp: true,
    focus: ["Product Engineering", "Mobile Architecture", "UI/UX Wireframing", "Financial Systems"],
    stack: ["Product Engineering", "PRD Architecture", "Figma UX", "Flutter", "Dart"],
    media: {
      cover: assetPath("/assets/projects/finora-1.jpeg"),
      dashboardPreview: assetPath("/assets/projects/finora-dashboard.jpeg"),
      aspectRatio: "2/1",
      orientation: "landscape",
      mobileMockups: [
        assetPath("/assets/projects/finora-dashboard.jpeg")
      ]
    },
    caseStudy: {
      overview: "Finora is a comprehensive personal finance application concept and product architecture designed to streamline budgeting, investment tracking, and multi-wallet balance consolidation.",
      problem: "Individual financial tracking is often scattered across banking apps, physical notes, and complex spreadsheets without an intuitive visual overview of net wealth.",
      solution: "A structured mobile financial concept supported by detailed Product Requirement Documentation (PRD v1.0) and high-fidelity UX prototypes.",
      product: "A mobile financial management concept focusing on user ergonomics, transaction categorization, and clear portfolio breakdown.",
      design: "Modern dark financial UI emphasizing typographic hierarchy, high-contrast data visualization, and restrained emerald accent cues.",
      development: "Conceptualized and prototyped with Flutter and Dart, specifying local encrypted data storage and secure state management.",
      technology: "Product Architecture, PRD v1.0, Flutter, Dart, UI/UX Design System.",
      architecture: "Client-side financial calculation architecture with local-first persistence specification and clean state separation.",
      keyFeatures: [
        "Multi-wallet Balance Aggregation",
        "Categorized Expense & Income Tracking",
        "Visual Monthly Budget Limits",
        "Asset Allocation Overview",
        "High-legibility Dark Mode Interface"
      ],
      features: [
        "Multi-wallet Balance Aggregation",
        "Categorized Expense & Income Tracking",
        "Visual Monthly Budget Limits",
        "Asset Allocation Overview",
        "High-legibility Dark Mode Interface"
      ],
      technologies: {
        mobile: ["Flutter Prototype", "Dart"],
        backend: ["PRD Architecture", "State Specification"]
      },
      status: "Concept / Prototyping"
    }
  },
  {
    id: "hyperassist",
    title: "HYPERASSIST",
    subtitle: "Santri Productivity & Task Workflow Platform",
    tagline: "Santri Productivity & Task Workflow Platform",
    description: "Product design and productivity workflow concept tailored for santri environments, featuring structured daily schedules, task prioritization, and PRD v1.2 specifications.",
    category: "mobile-app",
    featured: false,
    year: "2026",
    status: "Concept",
    accentColor: "#06b6d4",
    accent: "#06b6d4",
    isApp: true,
    focus: ["Product Design", "PRD v1.2", "UX Architecture", "Flutter Prototype"],
    stack: ["Product Design", "PRD v1.2", "UX Architecture", "Flutter", "Firebase"],
    media: {
      cover: assetPath("/assets/projects/hyperassist-1.jpg"),
      dashboardPreview: assetPath("/assets/projects/hyperassist-dashboard.jpeg"),
      aspectRatio: "1/1",
      orientation: "square",
      mobileMockups: [
        assetPath("/assets/projects/hyperassist-dashboard.jpeg")
      ]
    },
    caseStudy: {
      overview: "HyperAssist is a productivity and schedule coordination platform concept engineered to help santri and students organize educational agendas, daily routines, and shared duties.",
      problem: "Santri daily schedules involve structured prayer, recitation, and academic sessions that traditional generic calendar apps fail to represent intuitively.",
      solution: "A tailored mobile assistant application concept featuring dedicated timetable blocks, duty rotations, and notification triggers.",
      product: "A mobile utility concept supported by complete PRD v1.2 documentation and interface prototypes.",
      design: "Clean, high-density dashboard featuring quick-toggle status cards and prayer time synchronization markers.",
      development: "Prototyped in Flutter with planned Firebase Firestore synchronization for shared schedule updates.",
      technology: "Product Specifications, PRD v1.2, Flutter, Dart, UI/UX System.",
      architecture: "Relational schedule models designed for offline cacheability with periodic background sync.",
      keyFeatures: [
        "Santri Daily Routine & Timetable Tracker",
        "Assignment & Duty Rotation Reminders",
        "High-contrast Schedule Cards",
        "Offline-first Timetable Access",
        "Clear Status & Progress Markers"
      ],
      features: [
        "Santri Daily Routine & Timetable Tracker",
        "Assignment & Duty Rotation Reminders",
        "High-contrast Schedule Cards",
        "Offline-first Timetable Access",
        "Clear Status & Progress Markers"
      ],
      technologies: {
        mobile: ["Flutter", "Dart"],
        backend: ["Firebase Firestore Spec", "Local Cache"]
      },
      status: "Concept / PRD v1.2"
    }
  },
  {
    id: "demonz-coffee",
    title: "DEMONZ COFFEE",
    subtitle: "Artisan Coffee Brand & Live Digital Showcase",
    tagline: "Artisan Coffee Brand & Live Digital Showcase",
    description: "Artisan coffee brand and live digital ordering showcase at demonzcoffe.web.id, combining Lampung Robusta bean formulation, packaging typography, commercial photography, and direct-to-consumer Shopee and WhatsApp ordering.",
    category: "brand-business",
    featured: true,
    year: "2026",
    status: "Live Showcase",
    accentColor: "#f59e0b",
    accent: "#f59e0b",
    isApp: false,
    focus: ["Brand Architecture", "Commercial Photography", "E-Commerce Integration", "Web Presence"],
    stack: ["HTML5 / CSS3", "JavaScript", "Brand Architecture", "Commercial Photography", "E-Commerce"],
    media: {
      cover: assetPath("/assets/projects/demonz-coffee-logo.webp"),
      coverWebp: assetPath("/assets/projects/demonz-coffee-logo.webp"),
      aspectRatio: "1/1",
      orientation: "square"
    },
    links: {
      live: "https://demonzcoffe.web.id"
    },
    caseStudy: {
      overview: "Demonz Coffee is a live artisanal coffee brand and web showcase originating in Lampung, integrating bean roast formulation, packaging typography, commercial photography, and an active web ordering presence.",
      problem: "Artisan coffee ventures require strong visual differentiation and low-friction purchasing channels to convey bean quality and serve direct consumers.",
      solution: "A responsive digital showcase featuring high-resolution product photography, structured brand storytelling, direct WhatsApp ordering, and Shopee checkout integration, with Three.js WebGL canvas experiments explored in development.",
      product: "A live production website at demonzcoffe.web.id integrated with physical packaging and direct customer ordering channels.",
      design: "Tactile, warm visual palette combining rich coffee hues, structured grotesque typography, and minimalist product framing.",
      development: "Developed with responsive HTML5/CSS3 and JavaScript, with Three.js 3D WebGL staging explored in code history.",
      technology: "JavaScript, HTML5/CSS3, Commercial Food Photography, E-Commerce Integration, Three.js (Development Experiment).",
      architecture: "Static web storefront with direct Shopee marketplace checkout and interactive WhatsApp order generation.",
      keyFeatures: [
        "Original Lampung Robusta Bean Formulation",
        "High-resolution Commercial Product Photography",
        "Direct Shopee & WhatsApp Customer Ordering",
        "Brand Identity & Tactile Packaging Design",
        "Three.js 3D WebGL Staging & Experiments"
      ],
      features: [
        "Original Lampung Robusta Bean Formulation",
        "High-resolution Commercial Product Photography",
        "Direct Shopee & WhatsApp Customer Ordering",
        "Brand Identity & Tactile Packaging Design",
        "Three.js 3D WebGL Staging & Experiments"
      ],
      technologies: {
        frontend: ["HTML5", "CSS3", "JavaScript", "Three.js (Dev Experiment)"],
        backend: ["Shopee Storefront", "WhatsApp API"]
      },
      status: "Live Showcase"
    }
  },
  {
    id: "paskas-brand-system",
    title: "PASKAS BAHAGIA BRAND IDENTITY",
    subtitle: "Collaborative Brand Guidelines & Visual System",
    tagline: "Collaborative Brand Guidelines & Visual System",
    description: "Comprehensive 98-page brand identity guideline manual and social media design system developed collaboratively with the Pondok Multimedia Munzalan Indonesia (PMMI) media team.",
    category: "brand-business",
    featured: false,
    year: "2026",
    status: "Shipped",
    accentColor: "#ec4899",
    accent: "#ec4899",
    isApp: false,
    focus: ["Brand Identity", "Design System", "Editorial Design", "Typography"],
    stack: ["Brand Identity", "Design System", "Editorial Design", "Typography", "PMMI Collaboration"],
    media: {
      cover: assetPath("/assets/projects/paskas-logo.webp"),
      coverWebp: assetPath("/assets/projects/paskas-logo.webp"),
      aspectRatio: "1/1",
      orientation: "square"
    },
    caseStudy: {
      overview: "PASKAS Bahagia Brand Identity is a comprehensive 98-page brand guidelines manual and visual communication framework created collaboratively with the Pondok Multimedia Munzalan Indonesia (PMMI) media team.",
      problem: "Social campaigns and event promotions across regional chapters lacked visual consistency, clear color specifications, and uniform typography rules.",
      solution: "A standardized design system detailing logo anatomy, clear space, primary/secondary color palettes, typography scales, and print banner layouts.",
      product: "A 98-page vector brand book, social media asset toolkit, and verified print-ready banners.",
      design: "Warm, community-centric visual identity utilizing vibrant tones, accessible contrast, and clean layout grids.",
      development: "Authored in Adobe Illustrator and Figma, standardizing asset exports for both print production and digital publishing.",
      technology: "Vector Design, Typography Hierarchy, Print Layout Standards, Color Science.",
      architecture: "Modular brand token architecture establishing clear guidelines for regional volunteer media production.",
      keyFeatures: [
        "Comprehensive 98-page Brand Manual",
        "Logo Anatomy & Safe-zone Specifications",
        "Multi-channel Social Media Templates",
        "Print-ready Large Format Banner Standards",
        "Collaborative PMMI Media Team Attribution"
      ],
      features: [
        "Comprehensive 98-page Brand Manual",
        "Logo Anatomy & Safe-zone Specifications",
        "Multi-channel Social Media Templates",
        "Print-ready Large Format Banner Standards",
        "Collaborative PMMI Media Team Attribution"
      ],
      technologies: {
        frontend: ["Design Systems", "Typography Tokens"],
        backend: ["Print Specifications", "Asset Exports"]
      },
      status: "Shipped / Active Standard"
    }
  },
  {
    id: "creative-multimedia",
    title: "CREATIVE MULTIMEDIA & DOCUMENTARY",
    subtitle: "Cinematography, Color Grading & AI Enhancement",
    tagline: "Cinematography, Color Grading & AI Enhancement",
    description: "Documentary video production for PMMI events, cinematic color grading in DaVinci Resolve, commercial photography, and AI-assisted video super-resolution workflows.",
    category: "creative-direction",
    featured: false,
    year: "2026",
    status: "Shipped",
    accentColor: "#a855f7",
    accent: "#a855f7",
    isApp: false,
    focus: ["Cinematography", "DaVinci Resolve", "Color Grading", "Editorial Photography"],
    stack: ["Cinematography", "DaVinci Resolve", "Color Grading", "Editorial Photography", "AI Upscaling"],
    media: {
      cover: assetPath("/assets/photography/creative-multimedia.webp"),
      coverWebp: assetPath("/assets/photography/creative-multimedia.webp"),
      aspectRatio: "16/10",
      orientation: "landscape"
    },
    caseStudy: {
      overview: "Creative Multimedia is an ongoing production archive encompassing event documentary videography, cinematic color grading, editorial photography, and AI video restoration.",
      problem: "Capturing fast-paced institutional events while maintaining cinema-grade lighting, crisp audio, and high narrative coherence across multiple distribution formats.",
      solution: "A disciplined media production pipeline: structured shot lists, calibrated picture profiles, DaVinci Resolve color node trees, and AI frame upscaling.",
      product: "A versatile visual portfolio spanning short-form educational reels, field documentary edits, and commercial food photography.",
      design: "Cinematic realism characterized by natural skin tones, intentional contrast curves, and balanced compositional framing.",
      development: "End-to-end post-production workflows spanning multi-cam editing, loudness normalization, and export optimization.",
      technology: "Commercial Photography, Cinematography, DaVinci Resolve, Color Science, AI Super-Resolution.",
      architecture: "Structured asset pipeline for multi-platform delivery, grading, and archival documentation.",
      keyFeatures: [
        "PMMI Event Video Documentaries",
        "DaVinci Resolve Cinematic Color Grading",
        "Commercial Food & Product Photography",
        "AI-assisted Video Super-Resolution & Denoising",
        "Short-form Vertical Content Optimization"
      ],
      features: [
        "PMMI Event Video Documentaries",
        "DaVinci Resolve Cinematic Color Grading",
        "Commercial Food & Product Photography",
        "AI-assisted Video Super-Resolution & Denoising",
        "Short-form Vertical Content Optimization"
      ],
      technologies: {
        frontend: ["Cinematography", "Visual Direction"],
        backend: ["DaVinci Resolve", "Post-Production", "Color Science"]
      },
      status: "Shipped / Continuous Production"
    }
  }
,
  {
    id: "dmz-bot",
    title: "DMZ BOT // WHATSAPP AUTOMATION",
    subtitle: "Modular Resilient WhatsApp Agent & Automation Platform",
    tagline: "Production-Tested Node.js Autonomous WhatsApp Bot & Multi-Session Gateway",
    description: "High-resilience, modular WhatsApp automation and multi-session bot platform engineered in Node.js 20 on top of the Baileys WebSocket protocol. Implements role-based access tiers (FREE, VIP, OWNER), strict non-eval parsing, multi-provider LLM routing, and an auditable submission engine validated by 103 automated tests.",
    category: "ai-system",
    featured: true,
    year: "2026",
    status: "Production Ready",
    accentColor: "#06b6d4",
    accent: "#06b6d4",
    isApp: false,
    focus: ["WhatsApp Gateway", "Baileys Protocol", "Role-Based Access", "Zero-Eval AST Security", "Automated Testing"],
    stack: ["Node.js 20", "Baileys WebSocket", "Pino Logger", "Docker", "Node Native Test Runner"],
    media: {
      cover: assetPath("/assets/projects/dmz-bot-hero.svg"),
      coverWebp: assetPath("/assets/projects/dmz-bot-hero.svg"),
      aspectRatio: "16/10",
      orientation: "landscape"
    },
    caseStudy: {
      overview: "DMZ Bot is a hardened, production-tested WhatsApp automation gateway engineered for community operations, AI query routing, and deterministic user interaction.",
      problem: "Traditional WhatsApp bot implementations often suffer from unhandled socket drops, credential leakage in public repositories, unsafe eval()-based command parsing, and unbounded memory consumption under group message bursts.",
      solution: "Engineered with clean architectural boundaries: isolated session authentication directories, strict phone number JID normalization, a non-eval expression evaluator, role-based token quotas, and self-message loop mitigation with reserved outgoing IDs.",
      architecture: "Event-driven WebSocket stream listening via @whiskeysockets/baileys, decoupled command dispatcher, pluggable multi-session gateway, and in-memory rate-limiter with periodic state persistence.",
      keyFeatures: [
        "Multi-Session & Isolated Auth: Independent directory sandboxing preventing cross-account session contamination",
        "Three-Tier Access Control: Strict FREE, VIP, and OWNER permission hierarchies with dynamic rate limiting",
        "Safe Parser & Typo Suggestions: Pure AST expression evaluation without eval(), coupled with Levenshtein-based typo corrections",
        "Deterministic Content Moderation: Bank kata engine with bilingual seeding (ID & EN), state machine reviews, and tamper-resistant audit logs",
        "Automated Test Verification: 103 test cases covering session recovery, pairing code lifecycle, and security boundaries"
      ],
      features: [
        "Multi-Session & Isolated Auth: Independent directory sandboxing preventing cross-account session contamination",
        "Three-Tier Access Control: Strict FREE, VIP, and OWNER permission hierarchies with dynamic rate limiting",
        "Safe Parser & Typo Suggestions: Pure AST expression evaluation without eval(), coupled with Levenshtein-based typo corrections",
        "Deterministic Content Moderation: Bank kata engine with bilingual seeding (ID & EN), state machine reviews, and tamper-resistant audit logs",
        "Automated Test Verification: 103 test cases covering session recovery, pairing code lifecycle, and security boundaries"
      ],
      technologies: {
        backend: ["Node.js 20", "Baileys (v6.7.18)", "Pino Logger", "Dotenv"],
        infrastructure: ["Docker", "PM2 / ecosystem.config.cjs", "Linux Systemd"],
        ai: ["Pluggable LLM Provider Abstraction", "Token Quota Governor"]
      },
      metrics: [
        { label: "Automated Tests", value: "103 Passed (100%)" },
        { label: "Engine Runtime", value: "Node.js 20+" },
        { label: "Package Payload", value: "212 KB (Deploy Manifest)" },
        { label: "Eval Vulnerabilities", value: "0 (Pure AST)" }
      ],
      status: "Production Ready (103/103 Tests Passed)"
    }
  },
  {
    id: "offgrid-messenger",
    title: "OFFGRID MESSENGER",
    subtitle: "Android Offline BLE Messaging & Framing Protocol MVP",
    tagline: "Infrastructure-Free Encrypted Peer-to-Peer Android Communication Prototype",
    description: "Native Android messaging engine engineered for infrastructure-free, off-grid communication in disconnected environments. Implements custom Bluetooth Low Energy (BLE) GATT framing, deterministic message delivery state machines, and local encrypted Room persistence.",
    category: "mobile-app",
    featured: true,
    year: "2026",
    status: "Functional Prototype",
    accentColor: "#a855f7",
    accent: "#a855f7",
    isApp: true,
    focus: ["Android Architecture", "Bluetooth Low Energy", "Protocol Framing", "Room Persistence", "Material 3 Compose"],
    stack: ["Kotlin", "Jetpack Compose", "Android BLE GATT", "SQLite / Room DB", "SHA-256 Framing"],
    media: {
      cover: assetPath("/assets/projects/offgrid-hero.svg"),
      coverWebp: assetPath("/assets/projects/offgrid-hero.svg"),
      aspectRatio: "16/10",
      orientation: "landscape"
    },
    caseStudy: {
      overview: "A systems-level Android prototype designed to enable secure, asynchronous device-to-device communication without cellular networks or internet infrastructure.",
      problem: "Disaster response, outdoor expeditions, and field operations require reliable text messaging when telecommunications infrastructure collapses. Standard messaging apps are completely inoperable without cloud servers or Wi-Fi routers.",
      solution: "Developed an autonomous Android communication engine utilizing BLE advertisements, custom GATT protocol abstractions, monotonic sequence indexing, and an offline-first transactional message queue.",
      architecture: "Android 14 (API 34) native stack with Jetpack Compose UI, Room SQLite database, Coroutines Flow-driven reactive state, and a decoupled BLE transport layer featuring packet chunking and deduplication.",
      keyFeatures: [
        "BLE GATT Discovery & Framing: Compact payload packaging (<128 bytes per chunk) with CRC checksum validation",
        "Deterministic Delivery State Machine: Explicit pending -> delivered -> read states with optimistic local UI updates",
        "Conversation Threading & Shadow Redesign: Material 3 dark-mode interface with custom elevated shadow precision",
        "Local Cryptographic Integrity: SHA-256 packet hashing and recipient identity verification",
        "Regression Test Suite: 269 lines of Kotlin unit tests verifying message framing, ordering, and state persistence"
      ],
      features: [
        "BLE GATT Discovery & Framing: Compact payload packaging (<128 bytes per chunk) with CRC checksum validation",
        "Deterministic Delivery State Machine: Explicit pending -> delivered -> read states with optimistic local UI updates",
        "Conversation Threading & Shadow Redesign: Material 3 dark-mode interface with custom elevated shadow precision",
        "Local Cryptographic Integrity: SHA-256 packet hashing and recipient identity verification",
        "Regression Test Suite: 269 lines of Kotlin unit tests verifying message framing, ordering, and state persistence"
      ],
      technologies: {
        mobile: ["Kotlin 1.9", "Jetpack Compose", "Android SDK 26-34", "Room Database", "Coroutines Flow"],
        infrastructure: ["Gradle Kotlin DSL", "Android BLE GATT API"]
      },
      metrics: [
        { label: "Git Milestone", value: "P0.11 (12 Commits)" },
        { label: "APK Package Size", value: "9.42 MB Native" },
        { label: "SDK Compatibility", value: "Android 8.0 - 14.0 (API 26-34)" },
        { label: "Target State", value: "In Development Prototype" }
      ],
      status: "In Development — Milestone P0.11 (Local MVP Prototype)"
    }
  },
  {
    id: "thesk",
    title: "THESK",
    subtitle: "From Voices to Decisions — Human-Approved Meeting Intelligence",
    tagline: "Orchestration Skill Design for Local Meeting Minutes on UGREEN AI NAS",
    description: "AI Meeting Intelligence orchestration Skill developed for the UGREEN AI NAS Hackathon 2026. Converts recorded meeting audio into structured, human-approved Minutes of Meeting with explicit decisions, accountable action items, and a mandatory review gate before Markdown is saved. Statically validated against the official Uliya Starter Kit checker; physical NAS runtime testing remains pending.",
    category: "ai-system",
    featured: true,
    year: "2026",
    status: "Hackathon Submission Candidate — Static-Pass (Physical NAS Testing Pending)",
    accentColor: "#14b8a6",
    accent: "#14b8a6",
    isApp: false,
    focus: ["Meeting Intelligence", "Human-in-the-Loop Approval", "Orchestration Skill", "UGREEN AI NAS", "Evidence-Grounded Synthesis"],
    stack: ["Uliya Skill Kit v2.0.0", "SKILL.md Orchestration", "file-agent", "knowledge-agent", "Markdown"],
    media: {
      cover: assetPath("/assets/projects/thesk-hero.svg"),
      coverWebp: assetPath("/assets/projects/thesk-hero.svg"),
      dashboardPreview: assetPath("/assets/projects/thesk-hero.svg"),
      aspectRatio: "16/10",
      orientation: "landscape"
    },
    caseStudy: {
      overview: "THESK (From Voices to Decisions) is an AI Meeting Intelligence orchestration Skill designed for the UGREEN AI NAS Hackathon 2026. Built on the Uliya Skill Kit capability catalog v2.0.0, it turns recorded meeting audio into structured, human-approved Minutes of Meeting containing explicit decisions and accountable action items. The visual shown is a schematic of the documented workflow, not a product screenshot.",
      problem: "Recorded meetings accumulate in storage without usable documentation: manual note-taking and post-meeting write-ups are time-consuming, while raw audio alone does not provide a reliable record of decisions and commitments. Generic AI summaries add another risk by promoting tentative proposals or unresolved debate into apparent decisions.",
      solution: "THESK defines a strict four-stage orchestration workflow across registered NAS experts: discover audio via file-agent, transcribe and synthesize via knowledge-agent, pause for explicit human review in waiting_approval, and persist the approved Markdown only after confirmation. Synthesis separates confirmed decisions, discussion points, tentative proposals, and action items, and marks missing owners or deadlines as [NOT SPECIFIED].",
      product: "A single-file SKILL.md orchestration package (1 file, 8,246 bytes), a frozen Round 1 application (468-word answers to the 10 official questions), and a Round 2 finalist readiness pack comprising a 35-case test matrix, a 10-fixture audio corpus specification, a testing-day checklist, and an FMEA risk register. The test matrix is planned and untested pending physical NAS access; multi-file historical reconciliation and automated file tagging are not built.",
      design: "Explicit workflow states: waiting_user when the directory or target recording is ambiguous, waiting_approval before any storage write, and completed only when the child expert returns verified=true with outputFile. Missing approval, rejection, or cancellation transitions to cancelled with no storage mutation. Muffled or ambiguous audio is isolated for human review instead of being guessed.",
      development: "The parent Skill invokes no direct file APIs and delegates discovery to file-agent and transcription/storage to knowledge-agent. The SKILL.md package was validated with the official Starter Kit checker (check-skill.mjs) with a static-pass result, 0 errors, and 0 warnings. Physical UGREEN AI NAS runtime validation has not occurred; host ASR accuracy on bilingual meetings, long-audio memory limits, and approval gateway timeout behavior remain unverified.",
      technology: "Uliya Skill Kit capability catalog v2.0.0, ug-filesystem find (type=audio) via file-agent, ug-knowledge audio-transcription and save-text via knowledge-agent, SKILL.md orchestration, Markdown output.",
      architecture: "Hierarchical delegation architecture: the parent Skill coordinates file-agent and knowledge-agent without calling file APIs directly. A four-stage sequence (discovery, transcription and synthesis, human review, verified storage) enforces an approval boundary before write and treats missing approval as non-consent.",
      keyFeatures: [
        "Four-stage orchestration: discover audio, transcribe and synthesize, human review, verified save",
        "Explicit approval gate (waiting_approval) before any Markdown file is written",
        "Four-way semantic separation: confirmed decisions, discussion points, tentative proposals, action items",
        "Unassigned owners and deadlines marked as [NOT SPECIFIED]",
        "Unclear, muffled, or noisy segments isolated for human review",
        "Verified persistence: success only on verified=true with outputFile",
        "Statically validated SKILL.md package (0 errors, 0 warnings)"
      ],
      features: [
        "Four-stage orchestration: discover audio, transcribe and synthesize, human review, verified save",
        "Explicit approval gate (waiting_approval) before any Markdown file is written",
        "Four-way semantic separation: confirmed decisions, discussion points, tentative proposals, action items",
        "Unassigned owners and deadlines marked as [NOT SPECIFIED]",
        "Unclear, muffled, or noisy segments isolated for human review",
        "Verified persistence: success only on verified=true with outputFile",
        "Statically validated SKILL.md package (0 errors, 0 warnings)"
      ],
      technologies: {
        ai: ["Uliya Skill Kit catalog v2.0.0", "file-agent (ug-filesystem)", "knowledge-agent (ug-knowledge audio-transcription, save-text)"],
        backend: ["SKILL.md orchestration", "Markdown persistence"]
      },
      metrics: [
        { label: "Static Validator", value: "static-pass · 0 errors · 0 warnings" },
        { label: "Skill Package", value: "1 file · 8,246 bytes" },
        { label: "Round 1 Application", value: "468 / 500 words" },
        { label: "Physical NAS Runtime Tests", value: "Pending (not yet executed)" }
      ],
      status: "Hackathon Submission Candidate — Static-Pass (Physical NAS Testing Pending)"
    }
  }
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getAppProjects(): Project[] {
  return projects.filter((project) => project.isApp);
}

export function getCaseStudyProjects(): Project[] {
  return projects.filter((project) => Boolean(project.caseStudy));
}
