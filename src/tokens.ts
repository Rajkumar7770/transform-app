// ─── Design Tokens ────────────────────────────────────────────────────────────
export const T = {
  bg: "#080B12",
  surface: "#0F1320",
  surface2: "#161B2E",
  surface3: "#1E2540",
  border: "#252D45",
  borderLight: "#2E3858",
  gym: "#F97316",
  gymDim: "rgba(249,115,22,0.12)",
  gymGlow: "rgba(249,115,22,0.30)",
  dev: "#6366F1",
  devDim: "rgba(99,102,241,0.12)",
  green: "#22C55E",
  greenDim: "rgba(34,197,94,0.1)",
  gold: "#F59E0B",
  goldDim: "rgba(245,158,11,0.12)",
  red: "#EF4444",
  pink: "#EC4899",
  purple: "#A78BFA",
  text: "#E2E8F0",
  textMuted: "#64748B",
  textDim: "#94A3B8",
} as const;

export type TColor = (typeof T)[keyof typeof T];
