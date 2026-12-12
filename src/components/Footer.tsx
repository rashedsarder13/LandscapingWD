import { Mail, MapPin, Phone } from "lucide-react";
import { cacheLife } from "next/cache";

import { nav, site } from "@/config/site";
import { services } from "@/content/services";
import { FacebookIcon } from "./ui/FacebookIcon";
import { Logo } from "./ui/Logo";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="bg-ink pt-20 pb-28 text-paper sm:pb-12 lg:pt-28">
      <div className="container-x">
        <div className="grid gap-14 border-b border-paper/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="full" className="h-36 sm:h-40" />
            <p className="mt-6 max-w-sm leading-relaxed text-paper/85">
              {site.name} is a landscaping company based in {site.location}, creating garden
              transformations through hard and soft landscaping, brickwork and full renovation
              design.
            </p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 border border-paper/20 px-4 py-2.5 text-sm text-paper/90 transition-colors hover:border-accent-light hover:text-paper"
            >
              <FacebookIcon className="size-4" />
              Follow us on Facebook
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-[0.68rem] font-semibold tracking-[0.2em] text-paper/60 uppercase">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-paper/85 transition-colors hover:text-accent-light">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-[0.68rem] font-semibold tracking-[0.2em] text-paper/60 uppercase">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href="#services" className="text-paper/85 transition-colors hover:text-accent-light">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[0.68rem] font-semibold tracking-[0.2em] text-paper/60 uppercase">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-paper/85">
              <li>
                <a href={site.phone.href} className="flex items-center gap-3 transition-colors hover:text-accent-light">
                  <Phone className="size-4 text-accent-light" aria-hidden />
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all transition-colors hover:text-accent-light">
                  <Mail className="size-4 shrink-0 text-accent-light" aria-hidden />
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-accent-light" aria-hidden />
                {site.serviceArea}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs leading-relaxed text-paper/60 lg:flex-row lg:items-start lg:justify-between">
          <p>
            &copy; {year} {site.name}. Registered in {site.company.registeredIn}, company no.{" "}
            <a
              href={site.company.companiesHouse}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-paper"
            >
              {site.company.number}
            </a>
            .
          </p>
          <p className="max-w-md lg:text-right">
            Photography on this website is illustrative stock imagery from Unsplash and does not
            show {site.name} projects.
          </p>
        </div>
      </div>
    </footer>
  );
}
