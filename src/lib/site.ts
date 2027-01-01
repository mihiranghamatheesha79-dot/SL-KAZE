export type CategoryKey = "pc" | "mobile" | "browser" | "3d" | "2d";

export const SITE = {
  brand: "SL KAZE GAMING HUB",
  shortBrand: "SL KAZE",
  tagline: "Sri Lanka's premium gaming hub",
  description:
    "Discover, download and play the best PC, mobile, browser, 3D and 2D games — curated by SL KAZE Gaming Hub, proudly built for Sri Lankan gamers.",
  url: "https://slkaze.gg",
  email: "hello@slkaze.gg",
  location: "Colombo, Sri Lanka",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/games", label: "Games" },
  { href: "/channel", label: "SL KAZE" },
  { href: "/contact", label: "Contact" },
] as const;

export const CATEGORIES: {
  key: CategoryKey;
  label: string;
  short: string;
  description: string;
  icon: "pc" | "mobile" | "browser" | "cube" | "layers";
}[] = [
  {
    key: "pc",
    label: "PC Games",
    short: "PC",
    description: "High-end builds for Windows & Linux",
    icon: "pc",
  },
  {
    key: "mobile",
    label: "Mobile Games",
    short: "Mobile",
    description: "Android & iOS action, anywhere",
    icon: "mobile",
  },
  {
    key: "browser",
    label: "Browser Games",
    short: "Browser",
    description: "Instant play, zero installs",
    icon: "browser",
  },
  {
    key: "3d",
    label: "3D Games",
    short: "3D",
    description: "Immersive worlds & open worlds",
    icon: "cube",
  },
  {
    key: "2d",
    label: "2D Games",
    short: "2D",
    description: "Arcade classics & pixel action",
    icon: "layers",
  },
];

export function categoryLabel(key: string) {
  return CATEGORIES.find((c) => c.key === key)?.label ?? "Games";
}

export const SOCIALS = [
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@slkaze", icon: "youtube" as const },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/slkaze", icon: "instagram" as const },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/slkaze", icon: "facebook" as const },
  { key: "discord", label: "Discord", href: "https://discord.gg/slkaze", icon: "discord" as const },
  { key: "telegram", label: "Telegram", href: "https://t.me/slkaze", icon: "telegram" as const },
  { key: "email", label: "Email", href: "mailto:hello@slkaze.gg", icon: "mail" as const },
];

export const YOUTUBE = {
  handle: "@slkaze",
  channelUrl: "https://www.youtube.com/@slkaze",
  channelId: "UCM85eKQPqEEx0GX_fnM_KZg",
  name: "SL KAZE",
  subscribeUrl: "https://www.youtube.com/@slkaze/subscribe",
} as const;

export const ACCENTS = ["cyan", "blue", "purple"] as const;
export type AccentKey = (typeof ACCENTS)[number];

export function accentMap(accent?: string) {
  switch (accent) {
    case "purple":
      return { glow: "#a855f7", from: "#7c3aed", to: "#22d3ee" };
    case "blue":
      return { glow: "#3b82f6", from: "#2563eb", to: "#6366f1" };
    default:
      return { glow: "#22d3ee", from: "#06b6d4", to: "#3b82f6" };
  }
}
