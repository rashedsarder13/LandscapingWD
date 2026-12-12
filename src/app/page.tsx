import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileQuoteBar } from "@/components/MobileQuoteBar";
import { QuoteProvider } from "@/components/QuoteContext";
import { CallToAction } from "@/components/sections/CallToAction";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Services } from "@/components/sections/Services";
import { Transformations } from "@/components/sections/Transformations";
import { WhyChoose } from "@/components/sections/WhyChoose";

/*
 * Customer reviews are intentionally omitted: no review text could be verified
 * from public sources. Add a reviews section only with genuine, attributed reviews.
 */
export default function Home() {
  return (
    <QuoteProvider>
      <a
        href="#main"
        className="sr-only z-[60] bg-accent px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Services />
        <Transformations />
        <WhyChoose />
        <Gallery />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
      <MobileQuoteBar />
    </QuoteProvider>
  );
}
