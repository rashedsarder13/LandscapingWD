import type { PhotoKey } from "./photos";

export const galleryCategories = [
  "All",
  "Patios & Paving",
  "Brickwork & Walls",
  "Planting & Lawns",
  "Garden Design",
] as const;

export type GalleryCategory = Exclude<(typeof galleryCategories)[number], "All">;

export type GalleryItem = {
  photo: PhotoKey;
  title: string;
  category: GalleryCategory;
};

/**
 * Illustrative gallery. Swap these for WD Landscapes LTD's own project photos.
 * The layout handles any mix of portrait and landscape images.
 */
export const gallery: GalleryItem[] = [
  { photo: "brickHousePatio", title: "Porcelain dining terrace", category: "Patios & Paving" },
  { photo: "lavenderArchway", title: "Walled garden walk", category: "Brickwork & Walls" },
  { photo: "brickWallBorder", title: "Border against brick", category: "Planting & Lawns" },
  { photo: "gardenArbour", title: "Brick path and arbour", category: "Garden Design" },
  { photo: "stoneWallCoping", title: "Coursed wall with coping", category: "Brickwork & Walls" },
  { photo: "cottageGardenPath", title: "Cottage garden path", category: "Planting & Lawns" },
  { photo: "stoneStepsPlanting", title: "Wide garden steps", category: "Garden Design" },
  { photo: "drystoneWallRoses", title: "Wall and climbing roses", category: "Brickwork & Walls" },
  { photo: "gardenChairsRoses", title: "Quiet seating corner", category: "Planting & Lawns" },
  { photo: "gravelSeating", title: "Gravel seating area", category: "Garden Design" },
  { photo: "walledGarden", title: "Planting along an old wall", category: "Brickwork & Walls" },
  { photo: "formalGardenSteps", title: "Formal lawn and steps", category: "Garden Design" },
  { photo: "brickPathBorders", title: "Herringbone brick path", category: "Patios & Paving" },
  { photo: "courtyardPlanting", title: "Courtyard planting", category: "Planting & Lawns" },
];
