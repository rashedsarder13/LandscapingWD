/**
 * Single source of truth for business details.
 *
 * Everything here is taken from public records:
 *  - Company name, number, type and SIC code: Companies House (company 12559036).
 *  - Services: the company's public trade listing ("hard and soft landscaping,
 *    brickwork, full renovation design").
 *  - Phone, email and Facebook: the company's Facebook page (confirmed by the client team).
 *
 * Do not add claims (years trading, insurance, guarantees, awards, review scores)
 * unless they can be verified.
 */
export const site = {
  name: "WD Landscapes LTD",
  shortName: "WD Landscapes",
  tagline: "Landscaping & garden transformations in Derby",
  description:
    "WD Landscapes LTD is a Derby-based landscaping company offering garden transformations, hard and soft landscaping, brickwork and full garden renovation design.",
  location: "Derby",
  region: "Derbyshire",
  serviceArea: "Derby and the surrounding area",
  phone: {
    display: "07528 206373",
    href: "tel:+447528206373",
    international: "+44 7528 206373",
  },
  email: "LandscapingWD@outlook.com",
  facebook: "https://www.facebook.com/p/WD-Landscapes-LTD-100063652208166/",
  company: {
    number: "12559036",
    registeredIn: "England and Wales",
    companiesHouse:
      "https://find-and-update.company-information.service.gov.uk/company/12559036",
  },
  /** Set NEXT_PUBLIC_SITE_URL in production so canonical and Open Graph URLs are absolute. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const nav = [
  { label: "Home", href: "#top", id: "top" },
  { label: "About Us", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Our Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;
