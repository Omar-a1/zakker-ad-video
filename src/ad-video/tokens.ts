// الهوية البصرية المأخوذة حرفياً من public/css/style.css
export const LIGHT_THEME = {
  primary: "#0f766e",
  primaryLight: "#14b8a6",
  primaryDark: "#0d5a54",
  accent: "#f59e0b",
  bg: "#f8fafc",
  cardBg: "#ffffff",
  textMain: "#1e293b",
  textMuted: "#64748b",
  border: "#e2e8f0",
  radius: 14,
  radiusSm: 10,
  bannerGradient: "linear-gradient(135deg, #0f766e 0%, #0d5a54 100%)",
  fullWidthCardGradient:
    "linear-gradient(135deg, #ffffff 0%, rgba(15, 118, 110, 0.08) 100%)",
} as const;

export const DARK_THEME = {
  bg: "#090d16",
  cardBg: "#111827",
  primary: "#14b8a6",
  primaryLight: "#2dd4bf",
  primaryDark: "#0f766e",
  accent: "#fbbf24",
  textMain: "#f1f5f9",
  textMuted: "#94a3b8",
  border: "#1f293d",
} as const;

export const FONTS = {
  logo: "'Thmanyah Serif Display', 'Thmanyah Serif Text', 'Amiri', serif",
  heading: "'Thmanyah Serif Display', 'Thmanyah Serif Text', 'Amiri', serif",
  body: "'Thmanyah Sans', 'Cairo', system-ui, -apple-system, sans-serif",
  amiri: "'Amiri', 'Thmanyah Serif Text', serif",
} as const;

export const VOICEOVER_DURATION_SECONDS = 35.004;
export const VOICEOVER_FRAMES = Math.ceil(VOICEOVER_DURATION_SECONDS * 30); // 1051
export const OUTRO_FADE_FRAMES = 15;

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: VOICEOVER_FRAMES + OUTRO_FADE_FRAMES, // 1066 frames (~35.53s)
} as const;

export const SCENE_TIMINGS = {
  problem: { start: 0, duration: 210 }, // 0:00 – 0:07.0
  reveal: { start: 210, duration: 175 }, // 0:07.0 – 0:12.8
  notifications: { start: 385, duration: 245 }, // 0:12.8 – 0:21.0
  reading: { start: 630, duration: 245 }, // 0:21.0 – 0:29.2
  outro: { start: 875, duration: 191 }, // 0:29.2 – 0:35.5 (includes 15-frame fade out)
} as const;

export const SITE_URL = "zakkerr.vercel.app";
