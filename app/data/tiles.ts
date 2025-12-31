import { TileDefinition } from "../types/tiles";

export const TILES: TileDefinition[] = [
  // Was Mages - Row 0 (bas)
  {
    id: "ow",
    zone: "was-mages",
    label: "Ow",
    condition: "Ressource Ow",
    gridPosition: { row: 0, col: 0 },
  },
  {
    id: "mywwhe",
    zone: "was-mages",
    label: "Mywwhe",
    condition: "Ressource Mywwhe",
    gridPosition: { row: 0, col: 1 },
  },
  {
    id: "encens",
    zone: "was-mages",
    label: "Encens",
    condition: "Ressource Encens",
    gridPosition: { row: 0, col: 2 },
  },

  // Left Square (Date 25) - Rows 1-3
  {
    id: "left-1",
    zone: "left-square",
    label: "1",
    condition: "Base",
    gridPosition: { row: 1, col: 0 },
  },
  {
    id: "left-2",
    zone: "left-square",
    label: "2",
    condition: "Apparence Bouboule de Neige",
    gridPosition: { row: 1, col: 1 },
  },
  {
    id: "left-3",
    zone: "left-square",
    label: "3",
    condition: "Base",
    gridPosition: { row: 1, col: 2 },
  },
  {
    id: "left-4",
    zone: "left-square",
    label: "4",
    condition: "Base",
    gridPosition: { row: 2, col: 0 },
  },
  {
    id: "left-5",
    zone: "left-square",
    label: "5",
    condition: "Apparence Bouboule de Neige",
    gridPosition: { row: 2, col: 1 },
  },
  {
    id: "left-6",
    zone: "left-square",
    label: "6",
    condition: "Base",
    gridPosition: { row: 2, col: 2 },
  },
  {
    id: "left-7",
    zone: "left-square",
    label: "7",
    condition: "Base",
    gridPosition: { row: 3, col: 0 },
  },
  {
    id: "left-8",
    zone: "left-square",
    label: "8",
    condition: "Base",
    gridPosition: { row: 3, col: 1 },
  },
  {
    id: "left-9",
    zone: "left-square",
    label: "9",
    condition: "Base",
    gridPosition: { row: 3, col: 2 },
  },

  // Right Square (Date 12) - Rows 1-3
  {
    id: "right-1",
    zone: "right-square",
    label: "1",
    condition: "Apparence Kanigrou Hivernal",
    gridPosition: { row: 1, col: 4 },
  },
  {
    id: "right-2",
    zone: "right-square",
    label: "2",
    condition: "Apparence Kanigrou Hivernal",
    gridPosition: { row: 1, col: 5 },
  },
  {
    id: "right-3",
    zone: "right-square",
    label: "3",
    condition: "Base",
    gridPosition: { row: 1, col: 6 },
  },
  {
    id: "right-4",
    zone: "right-square",
    label: "4",
    condition: "Base",
    gridPosition: { row: 2, col: 4 },
  },
  {
    id: "right-5",
    zone: "right-square",
    label: "5",
    condition: "Base",
    gridPosition: { row: 2, col: 5 },
  },
  {
    id: "right-6",
    zone: "right-square",
    label: "6",
    condition: "Base",
    gridPosition: { row: 2, col: 6 },
  },
  {
    id: "right-7",
    zone: "right-square",
    label: "7",
    condition: "Base",
    gridPosition: { row: 3, col: 4 },
  },
  {
    id: "right-8",
    zone: "right-square",
    label: "8",
    condition: "Base",
    gridPosition: { row: 3, col: 5 },
  },
  {
    id: "right-9",
    zone: "right-square",
    label: "9",
    condition: "Base",
    gridPosition: { row: 3, col: 6 },
  },

  // Gifts line - Row 4
  {
    id: "gift-1",
    zone: "gifts",
    label: "Cadeau 1",
    condition: "Joli cadeau de Nowel",
    gridPosition: { row: 4, col: 1 },
  },
  {
    id: "gift-2",
    zone: "gifts",
    label: "Cadeau 2",
    condition: "Joli cadeau de Nowel",
    gridPosition: { row: 4, col: 2 },
  },
  {
    id: "gift-3",
    zone: "gifts",
    label: "Cadeau 3",
    condition: "Joli cadeau de Nowel",
    gridPosition: { row: 4, col: 3 },
  },
  {
    id: "gift-4",
    zone: "gifts",
    label: "Cadeau 4",
    condition: "Joli cadeau de Nowel",
    gridPosition: { row: 4, col: 4 },
  },
  {
    id: "gift-5",
    zone: "gifts",
    label: "Cadeau 5",
    condition: "Joli cadeau de Nowel",
    gridPosition: { row: 4, col: 5 },
  },

  // Wisdom line - Row 5
  {
    id: "sag-0-49",
    zone: "wisdom",
    label: "0-49",
    condition: "0 à 49 Sagesse",
    gridPosition: { row: 5, col: 1 },
  },
  {
    id: "sag-50-99",
    zone: "wisdom",
    label: "50-99",
    condition: "50 à 99 Sagesse",
    gridPosition: { row: 5, col: 2 },
  },
  {
    id: "sag-100-149",
    zone: "wisdom",
    label: "100-149",
    condition: "100 à 149 Sagesse",
    gridPosition: { row: 5, col: 3 },
  },
  {
    id: "sag-150-199",
    zone: "wisdom",
    label: "150-199",
    condition: "150 à 199 Sagesse",
    gridPosition: { row: 5, col: 4 },
  },
  {
    id: "sag-200+",
    zone: "wisdom",
    label: "200+",
    condition: "200+ Sagesse",
    gridPosition: { row: 5, col: 5 },
  },

  // NOWEL letters - Row 6
  {
    id: "letter-N",
    zone: "nowel",
    label: "N",
    condition: "Nom commence par N",
    gridPosition: { row: 6, col: 1 },
  },
  {
    id: "letter-O",
    zone: "nowel",
    label: "O",
    condition: "Nom commence par O",
    gridPosition: { row: 6, col: 2 },
  },
  {
    id: "letter-W",
    zone: "nowel",
    label: "W",
    condition: "Nom commence par W",
    gridPosition: { row: 6, col: 3 },
  },
  {
    id: "letter-E",
    zone: "nowel",
    label: "E",
    condition: "Nom commence par E",
    gridPosition: { row: 6, col: 4 },
  },
  {
    id: "letter-L",
    zone: "nowel",
    label: "L",
    condition: "Nom commence par L",
    gridPosition: { row: 6, col: 5 },
  },

  // Gate tiles - Row 7
  {
    id: "shield",
    zone: "gate",
    label: "Bouclier",
    condition: "Écu/Rondache/Bouclier qui pète",
    gridPosition: { row: 7, col: 2 },
  },
  {
    id: "brak",
    zone: "gate",
    label: "Brak",
    condition: "Brâkmarien + JcJ activé",
    gridPosition: { row: 7, col: 4 },
  },
  {
    id: "neutral",
    zone: "gate",
    label: "Neutre",
    condition: "Neutre + Signe de la main",
    gridPosition: { row: 8, col: 3 },
  },

  // Final tile - Row 9
  {
    id: "final",
    zone: "final",
    label: "Ouvrir",
    condition: "Ouvre la grille",
    gridPosition: { row: 9, col: 3 },
  },
];

export const ZONE_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  "was-mages": { bg: "bg-green-500/20", border: "border-green-500", text: "text-green-400" },
  "left-square": { bg: "bg-blue-500/20", border: "border-blue-500", text: "text-blue-400" },
  "right-square": { bg: "bg-cyan-500/20", border: "border-cyan-500", text: "text-cyan-400" },
  gifts: { bg: "bg-yellow-500/20", border: "border-yellow-500", text: "text-yellow-400" },
  wisdom: { bg: "bg-purple-500/20", border: "border-purple-500", text: "text-purple-400" },
  nowel: { bg: "bg-red-500/20", border: "border-red-500", text: "text-red-400" },
  gate: { bg: "bg-orange-500/20", border: "border-orange-500", text: "text-orange-400" },
  final: { bg: "bg-amber-400/30", border: "border-amber-400", text: "text-amber-300" },
};

export const ZONE_LABELS: Record<string, string> = {
  "was-mages": "Was Mages",
  "left-square": "Carré gauche (25)",
  "right-square": "Carré droite (12)",
  gifts: "Cadeaux",
  wisdom: "Sagesse",
  nowel: "NOWEL",
  gate: "Devant grille",
  final: "Finale",
};

export const BASE_CONDITIONS = [
  "Panoplie Papa Nowel (cape + chapeau)",
  "1x Joli cadeau de Nowel en inventaire",
  "Attitude « Offrir un cadeau »",
];
