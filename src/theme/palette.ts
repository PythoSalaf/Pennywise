export type Scheme = "light" | "dark";

export type Tokens = {
  app: string;
  card: string;
  subtle: string;
  line: string;
  ink: string;
  body: string;
  muted: string;
  faint: string;
  ghost: string;
  primary: string;
  primaryText: string;
  lime: string;
  onLime: string;
  positive: string;
  negative: string;
};

export const COLORS: Record<Scheme, Tokens> = {
  dark: {
    app: "#0A1230",
    card: "#121B3D",
    subtle: "#1B2650",
    line: "#1F2A55",
    ink: "#FFFFFF",
    body: "#D5DDF5",
    muted: "#9FB0E0",
    faint: "#7487BF",
    ghost: "#2B3A7A",
    primary: "#2456E8",
    primaryText: "#7C9CFF",
    lime: "#C6FF3D",
    onLime: "#0A1230",
    positive: "#C6FF3D",
    negative: "#FF8A7A",
  },

  light: {
    app: "#F4F7FF",
    card: "#FFFFFF",
    subtle: "#E8EEFF",
    line: "#DCE4F7",
    ink: "#0A1230",
    body: "#2B3558",
    muted: "#55618A",
    faint: "#5F6B94",
    ghost: "#C5CEE8",
    primary: "#2456E8",
    primaryText: "#2456E8",
    lime: "#C6FF3D",
    onLime: "#0A1230",
    positive: "#0A7D4F",
    negative: "#C93A2B",
  },
};

export const BRAND_GRADIENT: [string, string] = ["#1F4FE0", "#4B3BEE"];

export function hexToTriplet(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
