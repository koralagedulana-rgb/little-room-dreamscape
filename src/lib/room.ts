import type { LightColor } from "./fairy-lights";

export type ItemType =
  | "window"
  | "cathedralwindow"
  | "lights"
  | "corkboard"
  | "calendar"
  | "clock"
  | "frame"
  | "shelf"
  | "desk"
  | "monitor"
  | "lamp"
  | "mug"
  | "inbox"
  | "plant"
  | "cat"
  | "rug"
  | "trash"
  | "books"
  | "monstera"
  | "cactus"
  | "hangingplant"
  | "bookrow"
  | "openbook"
  | "speaker"
  | "candles"
  | "lantern"
  | "glowjar"
  | "vinelights"
  | "curtainlights"
  | "starlights"
  | "globelights"
  | "pothos"
  | "fern"
  | "snakeplant"
  | "ivy"
  | "windowseat"
  | "ivygarland"
  | "heartleaf"
  | "rubberplant"
  | "peacelily";

export interface RoomItem {
  id: string;
  type: ItemType;
  x: number; // % of room width (center)
  y: number; // % of room height (bottom anchor)
  scale: number;
  flip: boolean;
  z: number;
  photo?: string | undefined;
  lightColor?: LightColor | undefined;
}

export const CATALOG: Record<
  ItemType,
  { label: string; w: number; ratio: number; group: "Wall" | "Furniture" | "Decor" }
> = {
  window: { label: "Window", w: 16, ratio: 1.1, group: "Wall" },
  cathedralwindow: { label: "Cathedral window", w: 18, ratio: 1.9, group: "Wall" },
  lights: { label: "String lights", w: 46, ratio: 0.12, group: "Wall" },
  corkboard: { label: "Corkboard", w: 20, ratio: 0.72, group: "Wall" },
  calendar: { label: "Calendar", w: 7, ratio: 1.25, group: "Wall" },
  clock: { label: "Clock", w: 7, ratio: 1, group: "Wall" },
  frame: { label: "Photo frame", w: 8, ratio: 1.2, group: "Decor" },
  shelf: { label: "Bookshelf", w: 16, ratio: 1.6, group: "Furniture" },
  desk: { label: "Desk", w: 30, ratio: 0.5, group: "Furniture" },
  rug: { label: "Rug", w: 36, ratio: 0.18, group: "Furniture" },
  windowseat: { label: "Window seat", w: 20, ratio: 100 / 180, group: "Furniture" },
  monitor: { label: "Monitor", w: 13, ratio: 0.85, group: "Decor" },
  lamp: { label: "Desk lamp", w: 6, ratio: 1.5, group: "Decor" },
  mug: { label: "Coffee mug", w: 3.2, ratio: 1.1, group: "Decor" },
  inbox: { label: "Inbox tray", w: 9, ratio: 0.38, group: "Decor" },
  books: { label: "Book stack", w: 6, ratio: 0.7, group: "Decor" },
  bookrow: { label: "Book row", w: 10, ratio: 0.9, group: "Decor" },
  openbook: { label: "Open book", w: 8, ratio: 0.6, group: "Decor" },
  plant: { label: "Plant", w: 8, ratio: 1.5, group: "Decor" },
  monstera: { label: "Monstera", w: 11, ratio: 1.4, group: "Decor" },
  cactus: { label: "Cactus", w: 6, ratio: 1.6, group: "Decor" },
  hangingplant: { label: "Hanging plant", w: 8, ratio: 1.8, group: "Wall" },
  cat: { label: "Sleeping cat", w: 9, ratio: 0.55, group: "Decor" },
  trash: { label: "Wastebasket", w: 6, ratio: 1.2, group: "Decor" },
  speaker: { label: "Vintage speaker", w: 7, ratio: 1.45, group: "Furniture" },
  candles: { label: "Candles", w: 6, ratio: 1.1, group: "Decor" },
  lantern: { label: "Brass lantern", w: 5, ratio: 1.7, group: "Decor" },
  glowjar: { label: "Glow jar", w: 4.5, ratio: 1.4, group: "Decor" },
  vinelights: { label: "Vine fairy lights", w: 40, ratio: 0.22, group: "Wall" },
  curtainlights: { label: "Curtain fairy lights", w: 32, ratio: 0.525, group: "Wall" },
  starlights: { label: "Star fairy lights", w: 38, ratio: 0.225, group: "Wall" },
  globelights: { label: "Globe fairy lights", w: 36, ratio: 0.225, group: "Wall" },
  pothos: { label: "Trailing pothos", w: 9, ratio: 1.6, group: "Decor" },
  fern: { label: "Fern", w: 10, ratio: 1.1, group: "Decor" },
  snakeplant: { label: "Snake plant", w: 6, ratio: 1.9, group: "Decor" },
  ivy: { label: "Wall ivy", w: 14, ratio: 1.3, group: "Wall" },
  ivygarland: { label: "Ivy garland", w: 30, ratio: 0.3, group: "Wall" },
  heartleaf: { label: "Heartleaf vines", w: 9, ratio: 1.8, group: "Wall" },
  rubberplant: { label: "Rubber plant", w: 11, ratio: 1.7, group: "Decor" },
  peacelily: { label: "Peace lily", w: 8, ratio: 1.4, group: "Decor" },
};

export const THEMES = [
  { id: "academia", label: "Dark academia" },
  { id: "cream", label: "Cream morning" },
  { id: "dusk", label: "Golden dusk" },
  { id: "sage", label: "Sage cottage" },
  { id: "night", label: "Midnight cozy" },
] as const;
export type ThemeId = (typeof THEMES)[number]["id"];

let n = 0;
const mk = (type: ItemType, x: number, y: number, z: number, scale = 1): RoomItem => ({
  id: `d${n++}`,
  type,
  x,
  y,
  scale,
  flip: false,
  z,
});

export const DEFAULT_ITEMS: RoomItem[] = [
  mk("lights", 50, 14, 1),
  mk("window", 16, 52, 1),
  mk("corkboard", 48, 46, 1),
  mk("calendar", 66, 42, 1),
  mk("clock", 33, 28, 1),
  mk("rug", 50, 97, 2),
  mk("shelf", 85, 86, 3),
  mk("desk", 48, 86, 4),
  mk("monitor", 45, 63, 5),
  mk("lamp", 59, 63, 5),
  mk("mug", 52, 63, 6),
  mk("inbox", 36, 63, 6),
  mk("plant", 9, 92, 6),
  mk("cat", 70, 95, 7),
  mk("trash", 24, 95, 6),
  mk("speaker", 78, 92, 6),
];

export const STORAGE_KEY = "cozy-room-v1";
