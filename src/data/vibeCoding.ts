export interface VibeCodingPhoto {
  id: string;
  number: string;
  title: string;
  date: string;
  description: string;
  image: string;
  width: number;
  height: number;
}

export interface VibeCodingClip {
  id: string;
  number: string;
  title: string;
  duration: string;
  orientation: "landscape" | "portrait";
  description: string;
  src: string;
  poster: string;
  width: number;
  height: number;
}

// Authentic media imported from Google Drive `FOTOGRAFI /vibe coding `.
// Only labels that are directly observable in the media are used.
export const vibeCodingPhotos: VibeCodingPhoto[] = [
  {
    id: "vibe-01",
    number: "01",
    title: "WORKSTATION // SESSION LOG 01",
    date: "2026-07-31",
    description: "Single-monitor workspace running a code editor and terminal alongside project panels in a home room.",
    image: "/assets/photography/Creative/vibe-coding/vibe-01.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-02",
    number: "02",
    title: "WORKSTATION // SESSION LOG 02",
    date: "2026-08-14",
    description: "Dual-monitor session with code editor, terminal windows, and documentation open in a dark workspace.",
    image: "/assets/photography/Creative/vibe-coding/vibe-02.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-03",
    number: "03",
    title: "WORKSTATION // MOBILE PREVIEW",
    date: "2026-08-23",
    description: "Square-format photograph of a multi-monitor desk showing a mobile app preview beside code and terminal panels.",
    image: "/assets/photography/Creative/vibe-coding/vibe-03.webp",
    width: 1400,
    height: 1400,
  },
  {
    id: "vibe-04",
    number: "04",
    title: "WORKSTATION // TERMINAL OUTPUT",
    date: "2026-08-25",
    description: "Monitor filled with red terminal output and system logs during a debugging session.",
    image: "/assets/photography/Creative/vibe-coding/vibe-04.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-05",
    number: "05",
    title: "WORKSTATION // DESIGN & CODE",
    date: "2026-09-04",
    description: "Wide monitor displaying code editor, terminal, and visual interface preview panels side by side.",
    image: "/assets/photography/Creative/vibe-coding/vibe-05.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-06",
    number: "06",
    title: "WORKSTATION // APP SIMULATOR",
    date: "2026-09-06",
    description: "Multi-window coding session with a mobile app simulator visible on the right monitor.",
    image: "/assets/photography/Creative/vibe-coding/vibe-06.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-07",
    number: "07",
    title: "WORKSTATION // ASSISTANT CHAT",
    date: "2026-09-09",
    description: "Monitor showing a chat-based assistant interface alongside a mobile app preview and project files.",
    image: "/assets/photography/Creative/vibe-coding/vibe-07.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-08",
    number: "08",
    title: "WORKSTATION // MARKET DASHBOARD",
    date: "2026-10-02",
    description: "Multi-monitor desk showing code editor and live candlestick chart dashboards.",
    image: "/assets/photography/Creative/vibe-coding/vibe-08.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-09",
    number: "09",
    title: "WORKSTATION // DATA & CHARTS",
    date: "2026-10-05",
    description: "Wide monitor with tabular data, code panels, and market charts arranged across the screen.",
    image: "/assets/photography/Creative/vibe-coding/vibe-09.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-10",
    number: "10",
    title: "WORKSTATION // LANDING PREVIEW",
    date: "2026-10-06",
    description: "Monitor displaying a dark landing-page preview next to a code editor window.",
    image: "/assets/photography/Creative/vibe-coding/vibe-10.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-11",
    number: "11",
    title: "WORKSTATION // MOBILE SHOWCASE",
    date: "2026-10-12",
    description: "Monitor showing source code with a mobile app storefront preview on the right side.",
    image: "/assets/photography/Creative/vibe-coding/vibe-11.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-12",
    number: "12",
    title: "WORKSTATION // 3D SCENE",
    date: "2026-10-17",
    description: "Monitor showing code editor panels beside a 3D scene preview.",
    image: "/assets/photography/Creative/vibe-coding/vibe-12.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-13",
    number: "13",
    title: "WORKSTATION // VISUAL BUILDER",
    date: "2026-10-23",
    description: "Monitor displaying code editor, terminal, and a node-based visual preview window.",
    image: "/assets/photography/Creative/vibe-coding/vibe-13.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-14",
    number: "14",
    title: "TERMINAL // DEMONZDEV BOOT SCREEN",
    date: "2026-07-08",
    description: "Dark terminal session showing the DEMONZDEV ASCII banner and system information dashboard.",
    image: "/assets/photography/Creative/vibe-coding/vibe-14.webp",
    width: 933,
    height: 1400,
  },
  {
    id: "vibe-15",
    number: "15",
    title: "WORKSTATION // MOBILE APP SESSION",
    date: "2026-09-13",
    description: "Monitor showing code editor and terminal windows beside a mobile app preview.",
    image: "/assets/photography/Creative/vibe-coding/vibe-15.webp",
    width: 1050,
    height: 1400,
  },
  {
    id: "vibe-16",
    number: "16",
    title: "WORKSTATION // CODING ASSISTANT",
    date: "2026-10-05",
    description: "Monitor showing a terminal/chat coding session with code and mobile preview panels.",
    image: "/assets/photography/Creative/vibe-coding/vibe-16.webp",
    width: 1050,
    height: 1400,
  },
];

export const vibeCodingClips: VibeCodingClip[] = [
  {
    id: "vibe-session-01",
    number: "01",
    title: "HACKATHON UI // SCREEN RECORDING",
    duration: "00:59",
    orientation: "landscape",
    description: "Screen recording of the DEMONZDEV interface with mobile layout preview during a hackathon build session.",
    src: "/assets/photography/Creative/vibe-coding/vibe-session-01.mp4",
    poster: "/assets/photography/Creative/vibe-coding/poster-01.webp",
    width: 1280,
    height: 720,
  },
  {
    id: "vibe-session-02",
    number: "02",
    title: "AI TERMINAL // LAUNCHER SESSION",
    duration: "00:19",
    orientation: "landscape",
    description: "AI coding terminal session showing a session menu and launch options on a desktop monitor.",
    src: "/assets/photography/Creative/vibe-coding/vibe-session-02.mp4",
    poster: "/assets/photography/Creative/vibe-coding/poster-02.webp",
    width: 1280,
    height: 720,
  },
  {
    id: "vibe-session-03",
    number: "03",
    title: "MOBILE KEYBOARD // COMPANION CLIP",
    duration: "00:29",
    orientation: "portrait",
    description: "Vertical screen recording showing a code session with a terminal keyboard companion overlay.",
    src: "/assets/photography/Creative/vibe-coding/vibe-session-03.mp4",
    poster: "/assets/photography/Creative/vibe-coding/poster-03.webp",
    width: 720,
    height: 1280,
  },
  {
    id: "vibe-session-04",
    number: "04",
    title: "TERMINAL // CHAT CODING SESSION",
    duration: "00:15",
    orientation: "portrait",
    description: "Vertical clips of a terminal chat session with code output and visual comparison shown on screen.",
    src: "/assets/photography/Creative/vibe-coding/vibe-session-04.mp4",
    poster: "/assets/photography/Creative/vibe-coding/poster-04.webp",
    width: 720,
    height: 1280,
  },
  {
    id: "vibe-session-05",
    number: "05",
    title: "WORKSTATION // NIGHT DESK SETUP",
    duration: "00:24",
    orientation: "portrait",
    description: "Vertical clip panning across an active multi-monitor workstation during a night coding session.",
    src: "/assets/photography/Creative/vibe-coding/vibe-session-05.mp4",
    poster: "/assets/photography/Creative/vibe-coding/poster-05.webp",
    width: 720,
    height: 1280,
  },
];
