// The Wardrobe's five rails (moved out of fashion-words.ts, page weight 28 Nov 2026, so the Wardrobe page can read them
// without the A–Z).
export type Slot = "head" | "top" | "bottom" | "feet" | "extra";
export const SLOTS: { id: Slot; label: string }[] = [
  { id: "head", label: "Hair, hats & face" },
  { id: "top", label: "Tops, dresses & jackets" },
  { id: "bottom", label: "Skirts, trousers & legs" },
  { id: "feet", label: "Shoes & boots" },
  { id: "extra", label: "The finishing touch" },
];
