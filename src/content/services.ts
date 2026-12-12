import type { PhotoKey } from "./photos";

/**
 * Services the company publicly advertises: hard landscaping, soft landscaping,
 * brickwork and full renovation design, plus complete garden transformations
 * (shown in its public project posts). Descriptions explain what each service
 * covers. They do not make promises about guarantees, timescales or prices.
 */
export type Service = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  includes: string[];
  photo: PhotoKey;
};

export const services: Service[] = [
  {
    slug: "garden-transformations",
    title: "Garden Transformations",
    summary:
      "Tired or unloved gardens turned into spaces you'll want to spend time in, from the first sketch to the final plant.",
    body: [
      "A full transformation brings everything together: clearing the existing space, reshaping levels, laying new surfaces and planting it all up so the finished garden feels considered rather than pieced together.",
      "We'll talk through how you want to use the garden, whether that's entertaining, family time or simply somewhere calm to sit, and plan the work around it.",
    ],
    includes: [
      "Site clearance and preparation",
      "New layouts and levels",
      "Patios, paths and edging",
      "Lawns and planting",
    ],
    photo: "porcelainPatioGarden",
  },
  {
    slug: "hard-landscaping",
    title: "Hard Landscaping",
    summary:
      "The structure of a great garden: patios, paths, steps and edging built on proper foundations and finished with care.",
    body: [
      "Hard landscaping gives a garden its shape and makes it usable all year round. Good results depend on what's underneath, so preparation and sub-bases are treated as seriously as the finished surface.",
      "From a new patio for summer evenings to paths that link the different parts of your garden, every element is planned to sit comfortably with your home.",
    ],
    includes: [
      "Patios and paved areas",
      "Garden paths and steps",
      "Edging and borders",
      "Retaining features",
    ],
    photo: "pavingStoneWall",
  },
  {
    slug: "soft-landscaping",
    title: "Soft Landscaping",
    summary:
      "The living side of the garden: lawns, borders and planting that soften the hard lines and bring the space to life.",
    body: [
      "Soft landscaping is what makes a garden feel like a garden. It covers the lawn, the beds and the plants that give colour, texture and privacy through the seasons.",
      "Whether you're starting from bare soil or refreshing tired borders, the planting is chosen to suit the space, the light and how much upkeep you'd like.",
    ],
    includes: [
      "New lawns and turfing",
      "Border preparation",
      "Planting schemes",
      "Shrubs, hedging and trees",
    ],
    photo: "turfLaying",
  },
  {
    slug: "brickwork",
    title: "Brickwork",
    summary:
      "Garden walls, raised beds and built features in brick, laid neatly and built to look right for years to come.",
    body: [
      "Brickwork adds permanence and character to an outdoor space. A well-built wall or raised bed defines areas, adds height and ties the garden back to the house.",
      "Bricks and finishes are chosen to complement your property, with clean joints and solid footings so the work looks as good up close as it does from across the garden.",
    ],
    includes: [
      "Garden walls",
      "Raised beds and planters",
      "Steps and pillars",
      "Built-in features",
    ],
    photo: "brickWallPlanters",
  },
  {
    slug: "renovation-and-design",
    title: "Garden Renovation & Design",
    summary:
      "Full renovation designs that rethink the whole space, so every part of the garden works together.",
    body: [
      "Sometimes a garden needs more than a refresh. A full renovation design looks at the space as a whole: how you move through it, where the sun falls, what to keep and what to change.",
      "The design becomes the plan for the work, bringing hard and soft landscaping together into one finished garden.",
    ],
    includes: [
      "Initial ideas and layout",
      "Zoning and levels",
      "Material choices",
      "Planting plans",
    ],
    photo: "terracedGarden",
  },
];

export const serviceOptions = [
  ...services.map((s) => s.title),
  "Something else / not sure yet",
];
