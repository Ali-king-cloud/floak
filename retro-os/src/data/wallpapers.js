import goldenRingWallpaper from "../assets/wallpaper.png";

export const WALLPAPERS = [
  {
    id: "golden-ring",
    name: "Golden Ring",
    type: "image",
    src: goldenRingWallpaper,
    preview:
      "radial-gradient(circle at 66% 45%, rgba(235, 168, 92, 0.72), transparent 36%), linear-gradient(180deg, #0d0c0b 0%, #1c1611 65%, #090807 100%)",
  },
  {
    id: "obsidian-aurora",
    name: "Obsidian Aurora",
    type: "gradient",
    background:
      "radial-gradient(ellipse at 25% 20%, rgba(226, 160, 92, 0.28), transparent 48%), radial-gradient(ellipse at 78% 72%, rgba(72, 125, 168, 0.26), transparent 52%), radial-gradient(ellipse at 55% 45%, rgba(30, 56, 72, 0.5), transparent 65%), linear-gradient(145deg, #080a0f 0%, #10151d 50%, #09080a 100%)",
    preview:
      "radial-gradient(ellipse at 25% 20%, rgba(226, 160, 92, 0.45), transparent 50%), radial-gradient(ellipse at 78% 72%, rgba(72, 125, 168, 0.4), transparent 55%), linear-gradient(145deg, #080a0f 0%, #10151d 50%, #09080a 100%)",
  },
  {
    id: "cyber-dusk",
    name: "Cyber Dusk",
    type: "gradient",
    background:
      "radial-gradient(circle at 72% 28%, rgba(232, 118, 92, 0.34), transparent 42%), radial-gradient(circle at 22% 76%, rgba(128, 86, 184, 0.3), transparent 46%), linear-gradient(160deg, #0c0a12 0%, #1c1322 54%, #100e16 100%)",
    preview:
      "radial-gradient(circle at 72% 28%, rgba(232, 118, 92, 0.5), transparent 45%), radial-gradient(circle at 22% 76%, rgba(128, 86, 184, 0.45), transparent 50%), linear-gradient(160deg, #0c0a12 0%, #1c1322 54%, #100e16 100%)",
  },
  {
    id: "deep-ocean",
    name: "Deep Ocean",
    type: "gradient",
    background:
      "radial-gradient(ellipse at 60% 18%, rgba(64, 184, 180, 0.28), transparent 45%), radial-gradient(ellipse at 30% 80%, rgba(30, 88, 138, 0.36), transparent 52%), linear-gradient(180deg, #050d14 0%, #0a1b28 60%, #04090e 100%)",
    preview:
      "radial-gradient(ellipse at 60% 18%, rgba(64, 184, 180, 0.45), transparent 48%), linear-gradient(180deg, #050d14 0%, #0a1b28 60%, #04090e 100%)",
  },
  {
    id: "retro-teal",
    name: "Classic 95 Teal",
    type: "solid",
    background: "#008080",
    preview: "#008080",
  },
];

export const ACCENTS = [
  { id: "amber", name: "Amber Gold", color: "#e5a96c", soft: "rgba(229, 169, 108, 0.2)" },
  { id: "emerald", name: "Terminal Green", color: "#5cd68d", soft: "rgba(92, 214, 141, 0.18)" },
  { id: "sky", name: "Ice Blue", color: "#70b8ff", soft: "rgba(112, 184, 255, 0.18)" },
  { id: "violet", name: "Dusk Violet", color: "#b794f6", soft: "rgba(183, 148, 246, 0.18)" },
];

export function getWallpaperById(id) {
  return WALLPAPERS.find((wp) => wp.id === id) || WALLPAPERS[0];
}

export function getAccentById(id) {
  return ACCENTS.find((acc) => acc.id === id) || ACCENTS[0];
}
