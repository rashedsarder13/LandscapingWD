"use client";

import {
  ArrowRight,
  Check,
  ClipboardCopy,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Send,
} from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { site } from "@/config/site";
import { serviceOptions } from "@/content/services";
import { useQuote } from "../QuoteContext";
import { Button, ButtonLink, buttonClasses } from "../ui/Button";
import { FacebookIcon } from "../ui/FacebookIcon";
import { Reveal } from "../ui/Reveal";

type Fields = { name: string; email: string; phone: string; service: string; details: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// UK numbers: 07…, 01…, 02…, 03…, with optional +44 / spaces / dashes / brackets.
const UK_PHONE = /^(?:\+44\s?\(?0?\)?|0)(?:[\s-]?\d){9,10}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL.test(f.email.trim())) e.email = "That email address doesn't look quite right.";
  if (f.phone.trim() && !UK_PHONE.test(f.phone.trim()))
    e.phone = "Please enter a UK phone number, e.g. 07123 456789.";
  if (!f.service) e.service = "Please choose the service you're interested in.";
  if (f.details.trim().length < 20)
    e.details = "Please tell us a little about your project (at least 20 characters).";
  return e;
}

function composeEnquiry(f: Fields) {
  const subject = `Quote request: ${f.service} (${f.name.trim()})`;
  const body = [
    `Name: ${f.name.trim()}`,
    `Email: ${f.email.trim()}`,
    `Phone: ${f.phone.trim() || "Not provided"}`,
    `Service: ${f.service}`,
    "",
    "Project details:",
    f.details.trim(),
  ].join("\n");
  return { subject, body };
}

export function Contact() {
  const { service, setService } = useQuote();
  const [fields, setFields] = useState<Omit<Fields, "service">>({
    name: "",
    email: "",
    phone: "",
    details: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const readyRef = useRef<HTMLDivElement>(null);

  const all: Fields = { ...fields, service };

  const update = (key: keyof Fields, value: string) => {
    if (key === "service") setService(value);
    else setFields((prev) => ({ ...prev, [key]: value }));
    if (touched[key]) {
      const next = validate({ ...all, [key]: value });
      setErrors((prev) => ({ ...prev, [key]: next[key] }));
    }
  };

  const blur = (key: keyof Fields) => {
    // Only validate on blur once something has been entered. Flagging empty fields
    // on blur shifts the layout as the visitor clicks "Continue", and the click is lost.
    if (!all[key].trim() && !touched[key]) return;
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validate(all)[key] }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(all);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, service: true, details: true });
    const first = (Object.keys(found) as (keyof Fields)[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setReady(true);
    window.setTimeout(() => readyRef.current?.focus(), 50);
  };

  const { subject, body } = composeEnquiry(all);
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const fieldClass = (key: keyof Fields) =>
    `mt-2 block w-full border-0 border-b bg-transparent px-0 py-3 text-base text-text placeholder:text-muted/60 transition-colors focus:ring-0 focus:outline-none ${
      errors[key] ? "border-red-700 focus:border-red-700" : "border-text/25 focus:border-accent-deep"
    }`;

  const errorText = (key: keyof Fields) =>
    errors[key] ? (
      <p id={`enquiry-${key}-error`} className="mt-2 text-sm text-red-700">
        {errors[key]}
      </p>
    ) : null;

  const a11y = (key: keyof Fields) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `enquiry-${key}-error` : undefined,
  });

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Details */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-accent-deep">Contact</p>
            <h2
              id="contact-heading"
              className="mt-6 font-display text-5xl leading-[1.04] font-light tracking-[-0.02em] text-balance sm:text-6xl"
            >
              Let&apos;s talk about <em className="italic">your garden.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Tell us what you have in mind and we&apos;ll get back to you to talk through your
              ideas and arrange a free quote.
            </p>
          </Reveal>

          <Reveal delay={120} as="ul" className="mt-12 divide-y divide-line border-y border-line">
            <li>
              <a href={site.phone.href} className="group flex items-center gap-5 py-6">
                <Phone className="size-5 text-accent-deep" aria-hidden />
                <span>
                  <span className="block text-[0.68rem] font-semibold tracking-[0.18em] text-muted uppercase">
                    Call
                  </span>
                  <span className="mt-1 block font-display text-2xl transition-colors group-hover:text-accent-deep">
                    {site.phone.display}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-5 py-6">
                <Mail className="size-5 text-accent-deep" aria-hidden />
                <span className="min-w-0">
                  <span className="block text-[0.68rem] font-semibold tracking-[0.18em] text-muted uppercase">
                    Email
                  </span>
                  <span className="mt-1 block truncate font-display text-xl transition-colors group-hover:text-accent-deep sm:text-2xl">
                    {site.email}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 py-6"
              >
                <FacebookIcon className="size-5 text-accent-deep" />
                <span>
                  <span className="block text-[0.68rem] font-semibold tracking-[0.18em] text-muted uppercase">
                    Facebook
                  </span>
                  <span className="mt-1 block font-display text-2xl transition-colors group-hover:text-accent-deep">
                    See our latest projects
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-5 py-6">
              <MapPin className="size-5 text-accent-deep" aria-hidden />
              <span>
                <span className="block text-[0.68rem] font-semibold tracking-[0.18em] text-muted uppercase">
                  Based in
                </span>
                <span className="mt-1 block font-display text-2xl">{site.serviceArea}</span>
              </span>
            </li>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={80} className="lg:col-span-7">
          <div className="border border-line bg-white/60 p-6 sm:p-10 lg:p-12">
            {!ready ? (
              <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby="form-heading">
                <h3 id="form-heading" className="font-display text-3xl">
                  Request a free quote
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Fields marked <span aria-hidden>*</span>
                  <span className="sr-only">with an asterisk</span> are required.
                </p>

                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiry-name" className="text-sm font-semibold">
                      Name <span aria-hidden>*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={fields.name}
                      onChange={(e) => update("name", e.target.value)}
                      onBlur={() => blur("name")}
                      className={fieldClass("name")}
                      placeholder="Your full name"
                      {...a11y("name")}
                    />
                    {errorText("name")}
                  </div>
                  <div>
                    <label htmlFor="enquiry-email" className="text-sm font-semibold">
                      Email <span aria-hidden>*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      value={fields.email}
                      onChange={(e) => update("email", e.target.value)}
                      onBlur={() => blur("email")}
                      className={fieldClass("email")}
                      placeholder="you@example.co.uk"
                      {...a11y("email")}
                    />
                    {errorText("email")}
                  </div>
                  <div>
                    <label htmlFor="enquiry-phone" className="text-sm font-semibold">
                      Phone <span className="font-normal text-muted">(optional)</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={fields.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      onBlur={() => blur("phone")}
                      className={fieldClass("phone")}
                      placeholder="07123 456789"
                      {...a11y("phone")}
                    />
                    {errorText("phone")}
                  </div>
                  <div>
                    <label htmlFor="enquiry-service" className="text-sm font-semibold">
                      Service required <span aria-hidden>*</span>
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      required
                      value={service}
                      onChange={(e) => update("service", e.target.value)}
                      onBlur={() => blur("service")}
                      className={`${fieldClass("service")} cursor-pointer ${service ? "" : "text-muted/80"}`}
                      {...a11y("service")}
                    >
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {serviceOptions.map((o) => (
                        <option key={o} value={o} className="text-text">
                          {o}
                        </option>
                      ))}
                    </select>
                    {errorText("service")}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="enquiry-details" className="text-sm font-semibold">
                      Project details <span aria-hidden>*</span>
                    </label>
                    <textarea
                      id="enquiry-details"
                      name="details"
                      rows={5}
                      required
                      value={fields.details}
                      onChange={(e) => update("details", e.target.value)}
                      onBlur={() => blur("details")}
                      className={`${fieldClass("details")} resize-y`}
                      placeholder="Tell us about your garden, what you'd like to change and roughly where you're based."
                      {...a11y("details")}
                    />
                    {errorText("details")}
                  </div>
                </div>

                <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-relaxed text-muted">
                    Your details are only used to respond to your enquiry.
                  </p>
                  <Button type="submit">
                    Continue
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Button>
                </div>
              </form>
            ) : (
              <div
                ref={readyRef}
                tabIndex={-1}
                role="status"
                aria-labelledby="ready-heading"
                className="outline-none"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-secondary text-white">
                  <Check className="size-6" aria-hidden />
                </span>
                <h3 id="ready-heading" className="mt-6 font-display text-3xl">
                  Your enquiry is ready to send
                </h3>
                <p className="mt-3 leading-relaxed text-muted">
                  Thanks, {fields.name.trim().split(" ")[0]}. <strong className="text-text">Nothing has been sent yet.</strong>{" "}
                  Press the button below to open your email app with your enquiry already filled
                  in, then hit send. If you&apos;d rather, give us a call.
                </p>

                <dl className="mt-8 grid gap-4 border-y border-line py-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-muted">Service</dt>
                    <dd className="mt-1 font-semibold">{service}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Reply to</dt>
                    <dd className="mt-1 font-semibold break-all">{fields.email}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-muted">Project details</dt>
                    <dd className="mt-1 whitespace-pre-line">{fields.details}</dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <ButtonLink href={mailto}>
                    <Send className="size-4" aria-hidden />
                    Send by email
                  </ButtonLink>
                  <ButtonLink href={site.phone.href} variant="outline-dark">
                    <Phone className="size-4" aria-hidden />
                    Call {site.phone.display}
                  </ButtonLink>
                </div>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  <button type="button" onClick={copy} className={buttonClasses("ghost-dark")}>
                    <ClipboardCopy className="size-4" aria-hidden />
                    {copied ? "Copied to clipboard" : `Copy enquiry to send to ${site.email}`}
                  </button>
                  <button type="button" onClick={() => setReady(false)} className={buttonClasses("ghost-dark")}>
                    <Pencil className="size-4" aria-hidden />
                    Edit enquiry
                  </button>
                </div>
                <p className="sr-only" aria-live="polite">
                  {copied ? "Enquiry copied to clipboard" : ""}
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
