import type { StaticImageData } from "next/image";

import brickHousePatio from "@/assets/photos/brick-house-patio.jpg";
import brickPathBorders from "@/assets/photos/brick-path-borders.jpg";
import brickPathPlanting from "@/assets/photos/brick-path-planting.jpg";
import brickWallBorder from "@/assets/photos/brick-wall-border.jpg";
import brickWallPlanters from "@/assets/photos/brick-wall-planters.jpg";
import circularPatio from "@/assets/photos/circular-patio.jpg";
import cottageGardenPath from "@/assets/photos/cottage-garden-path.jpg";
import courtyardPlanting from "@/assets/photos/courtyard-planting.jpg";
import drystoneWallRoses from "@/assets/photos/drystone-wall-roses.jpg";
import formalGardenSteps from "@/assets/photos/formal-garden-steps.jpg";
import gardenArbour from "@/assets/photos/garden-arbour.jpg";
import gardenChairsRoses from "@/assets/photos/garden-chairs-roses.jpg";
import gravelSeating from "@/assets/photos/gravel-seating.jpg";
import heroGardenDeck from "@/assets/photos/hero-garden-deck.jpg";
import landscaperAtWork from "@/assets/photos/landscaper-at-work.jpg";
import lavenderArchway from "@/assets/photos/lavender-archway.jpg";
import lawnBefore from "@/assets/photos/lawn-before.jpg";
import pavingDetail from "@/assets/photos/paving-detail.jpg";
import pavingStoneWall from "@/assets/photos/paving-stone-wall.jpg";
import porcelainPatioGarden from "@/assets/photos/porcelain-patio-garden.jpg";
import stonePatioLawn from "@/assets/photos/stone-patio-lawn.jpg";
import stoneStepsPlanting from "@/assets/photos/stone-steps-planting.jpg";
import stoneWallCoping from "@/assets/photos/stone-wall-coping.jpg";
import terracedGarden from "@/assets/photos/terraced-garden.jpg";
import turfLaying from "@/assets/photos/turf-laying.jpg";
import walledGarden from "@/assets/photos/walled-garden.jpg";

/**
 * IMPORTANT: every photo below is illustrative stock photography from Unsplash
 * (Unsplash License). None of them show WD Landscapes LTD's own work, and the
 * site labels them as illustrative wherever it presents "projects".
 * Replace them with the company's own project photos (see README).
 */
export type Photo = {
  src: StaticImageData;
  alt: string;
  credit: string;
  source: string;
};

const unsplash = (id: string) => `https://unsplash.com/photos/${id}`;

export const photos = {
  heroGardenDeck: {
    src: heroGardenDeck,
    alt: "Hardwood decking beside a natural stone retaining wall and planted border in evening light",
    credit: "FRAEM GmbH",
    source: unsplash("XetPrcHCzZg"),
  },
  brickPathPlanting: {
    src: brickPathPlanting,
    alt: "Curving red brick path edged with stone, between tall hedging and colourful planting",
    credit: "Annie Tray-Gavin",
    source: unsplash("aqqx2yrVB2M"),
  },
  porcelainPatioGarden: {
    src: porcelainPatioGarden,
    alt: "Finished back garden with a pale porcelain patio, fresh lawn and planted borders",
    credit: "Tile Merchant Ireland",
    source: unsplash("wd3L9AMXcUU"),
  },
  lawnBefore: {
    src: lawnBefore,
    alt: "Plain, unlandscaped back garden of open lawn with a timber fence",
    credit: "Giorgio Trovato",
    source: unsplash("xink7jYt7hQ"),
  },
  brickHousePatio: {
    src: brickHousePatio,
    alt: "Porcelain patio and dining set outside a red brick house with clipped topiary",
    credit: "Elise Brown",
    source: unsplash("ebrpvrJQu-0"),
  },
  pavingStoneWall: {
    src: pavingStoneWall,
    alt: "New block paving meeting a natural stone wall with low hedging and slate chippings",
    credit: "Sergej (skstrannik)",
    source: unsplash("R1qv7DLqD-c"),
  },
  pavingDetail: {
    src: pavingDetail,
    alt: "Close view of crisp block paving leading to a stone wall and lavender hedge",
    credit: "Sergej (skstrannik)",
    source: unsplash("taaMG-ioJU8"),
  },
  turfLaying: {
    src: turfLaying,
    alt: "Hands pressing a roll of fresh turf into prepared soil",
    credit: "FRAEM GmbH",
    source: unsplash("5xML_2EClnA"),
  },
  brickWallPlanters: {
    src: brickWallPlanters,
    alt: "Reclaimed brick garden wall topped with planters",
    credit: "Josh Chiodo",
    source: unsplash("nSBm8Xg9cuo"),
  },
  terracedGarden: {
    src: terracedGarden,
    alt: "Modern terraced garden with white rendered walls, steps, lawn and lush planting",
    credit: "Look Up Look Down Photography",
    source: unsplash("-o7ASOHDV9E"),
  },
  stonePatioLawn: {
    src: stonePatioLawn,
    alt: "Stone-clad home with sun loungers on a patio and stepping stones across the lawn",
    credit: "Arlind Photography",
    source: unsplash("bGaG3Cfp2WA"),
  },
  circularPatio: {
    src: circularPatio,
    alt: "Circular granite sett patio framed by a low stone wall and planting",
    credit: "Sergej (skstrannik)",
    source: unsplash("NvApISBMvXY"),
  },
  courtyardPlanting: {
    src: courtyardPlanting,
    alt: "Small paved courtyard garden filled with potted plants and seating",
    credit: "Georgi Kalaydzhiev",
    source: unsplash("KJ3BwWPA3mI"),
  },
  gravelSeating: {
    src: gravelSeating,
    alt: "Gravel seating area with outdoor furniture and raised timber planter",
    credit: "Clay Banks",
    source: unsplash("OtBwtMTTxWQ"),
  },
  lavenderArchway: {
    src: lavenderArchway,
    alt: "Lavender-lined gravel path leading to a brick archway in a walled garden",
    credit: "Annie Spratt",
    source: unsplash("J3tC6O4DZiM"),
  },
  gardenArbour: {
    src: gardenArbour,
    alt: "Brick path running beneath a timber arbour covered in climbing plants",
    credit: "Tim Cooper",
    source: unsplash("XfqGuWevmvs"),
  },
  cottageGardenPath: {
    src: cottageGardenPath,
    alt: "Stone path through a colourful cottage garden towards a thatched cottage",
    credit: "Daisy",
    source: unsplash("FSpl99D6hrk"),
  },
  stoneWallCoping: {
    src: stoneWallCoping,
    alt: "Neatly coursed stone wall with flat coping and planting at its base",
    credit: "Sergej (skstrannik)",
    source: unsplash("f7poIvVWtfg"),
  },
  drystoneWallRoses: {
    src: drystoneWallRoses,
    alt: "Dry stone wall with pink climbing roses tumbling over the top",
    credit: "Phil Hearing",
    source: unsplash("EpMJ3CXY8WQ"),
  },
  walledGarden: {
    src: walledGarden,
    alt: "Old brick garden wall lined with climbers and cottage-garden planting",
    credit: "Annie Spratt",
    source: unsplash("DOIG0KzIxEM"),
  },
  landscaperAtWork: {
    src: landscaperAtWork,
    alt: "Landscaper in work trousers pushing a wheelbarrow across a lawn",
    credit: "FRAEM GmbH",
    source: unsplash("LVJnIiIeyO0"),
  },
  gardenChairsRoses: {
    src: gardenChairsRoses,
    alt: "Timber garden chairs on a terrace in front of climbing pink roses",
    credit: "Caroline Badran",
    source: unsplash("b9feX5R_hrk"),
  },
  formalGardenSteps: {
    src: formalGardenSteps,
    alt: "Formal garden with clipped topiary, lawn and wide stone steps",
    credit: "Antonio Groß",
    source: unsplash("h7WoN6ATv2U"),
  },
  stoneStepsPlanting: {
    src: stoneStepsPlanting,
    alt: "Broad stone steps rising through a garden edged with seasonal planting",
    credit: "Naoki Suzuki",
    source: unsplash("iYDSYuRAI3E"),
  },
  brickWallBorder: {
    src: brickWallBorder,
    alt: "Deep flowering border in front of a weathered brick garden wall",
    credit: "Tanya Barrow",
    source: unsplash("BvD0Rq0mEtM"),
  },
  brickPathBorders: {
    src: brickPathBorders,
    alt: "Herringbone brick path winding between rounded shrubs and flower beds",
    credit: "Annie Tray-Gavin",
    source: unsplash("MJwb8dEQmr0"),
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
