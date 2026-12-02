import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import ExperienceCard, { type ExperienceCardProps } from "@/components/ui/ExperienceCard";
import HeroSequence from "@/components/HeroSequence";

// ─── SEO On-Page ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Cavallo Natura | Centro Equestre Premium in Maremma Toscana",
  description: "Passeggiate a cavallo tra la pineta del Tombolo e le spiagge di Marina di Grosseto, con istruttore. Per principianti ed esperti.",
};

// ─── Mock Dati Tipizzati per la Homepage ────────────────────────────────────
const homeExperiences: ExperienceCardProps[] = [
  {
    title: "Passeggiate in Pineta",
    description: "Una passeggiata all'ombra dei pini della pineta del Tombolo, accompagnata da un istruttore e adatta anche a chi è alla prima esperienza.",
    imageSrc: "/home/passeggiata-in-pineta.png",
    imageAlt: "Gruppo di cavalieri in passeggiata nella pineta del Tombolo",
    href: "/esperienze/in-pineta",
    ctaLabel: "Vedi il percorso →",
  },
  {
    title: "Calici al Tramonto",
    description: "Raggiungi a cavallo la riva del mare e brinda al tramonto con il drink che hai scelto. Per coppie o piccoli gruppi di amici.",
    imageSrc: "/home/calici-al-tramonto.jpg",
    imageAlt: "Cavalieri con calici al tramonto sulla spiaggia",
    href: "/servizi-elite",
    badge: "Elite",
    ctaLabel: "Vedi l'esperienza →",
  },
];

export default function HomePage() {
  return (
    // Il <main> è nel layout: qui basta un contenitore
    <div className="w-full bg-[var(--color-sand)] overflow-x-hidden">
      
      {/* 
        1. STRUTTURA DEL FLUSSO:
        <HeroSequence /> posizionata come primissimo elemento assoluto (altezza viewport).
        Essendo collegata a GSAP (pin: true), bloccherà lo scroll della pagina intercettandolo
        e interpolando i frame nel canvas.
      */}
      <HeroSequence />

      {/* 
        2. STACCO "BREATHTAKING":
        Il container successivo incorpora pt-32 o pt-40. GSAP (alla fine del pin della Hero)
        rilascia lo scroll nativo. Il padding enorme garantisce che la sezione introduttiva 
        scenda rivelandosi in maniera aggraziata e distante dall'impatto forte del Canvas.
      */}
      <div className="relative z-10 w-full pt-32 md:pt-40">
        
        {/* ════════════════════════════════════════════════════════════
            INTRO SECTION (Design System e Colori Tailwind v4)
            ════════════════════════════════════════════════════════════ */}
        <section className="container mx-auto px-4 md:px-8 pb-24 md:pb-32">
          <article className="max-w-4xl mx-auto text-center flex flex-col items-center">
            
            {/* Divisore decorativo d'eleganza */}
            <div data-reveal-line className="w-16 h-px bg-[var(--color-wine)] opacity-50 mb-8" aria-hidden="true" />

            <span data-reveal data-reveal-delay="0.1" className="block font-sans text-lg md:text-xl text-[var(--color-wine)] font-medium tracking-wide mb-4">
              Centro equestre a Marina di Grosseto
            </span>
            <h2 data-reveal data-reveal-delay="0.18" className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold mb-8 text-[var(--color-wine)] leading-tight">
              Passeggiate a Cavallo in Maremma
            </h2>

            <p data-reveal data-reveal-delay="0.28" className="text-lg md:text-xl leading-relaxed mb-12 text-[var(--color-saddle)] font-medium">
              Portiamo a cavallo tra la pineta del Tombolo e le spiagge di Marina di Grosseto, sempre con un istruttore. Si va dal passo tranquillo, per chi non è mai salito in sella, al galoppo sulla battigia, per chi ha già esperienza.
            </p>

            <div data-reveal data-reveal-delay="0.4" className="flex flex-wrap items-center justify-center gap-6">
              <Button as="link" href="/esperienze" variant="primary" size="lg">
                Vedi le esperienze
              </Button>
              <Button as="link" href="/chi-siamo" variant="outline" size="lg">
                Leggi la nostra storia
              </Button>
            </div>
          </article>
        </section>

        {/* ════════════════════════════════════════════════════════════
            ESPERIENZE SECTION (Griglia Layout)
            ════════════════════════════════════════════════════════════ */}
        <section className="bg-[var(--color-cn-cream)] py-24 md:py-32 lg:py-40">
          <div className="container mx-auto px-4 md:px-8">
            
            {/* Intestazione Sezione */}
            <header data-reveal className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <span className="block font-sans text-base md:text-lg text-[var(--color-wine)] font-medium tracking-wide mb-4">
                Le nostre esperienze
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-[var(--color-wine)] mb-6 leading-tight">
                Le passeggiate a cavallo
              </h2>
              <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-[var(--color-saddle)] font-medium">
                Scegli il percorso in base al tuo livello. Ogni uscita è accompagnata da un istruttore.
              </p>
            </header>

            {/* Layout a Griglia (Breathtaking gap) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {homeExperiences.map((exp, index) => (
                <ExperienceCard key={index} {...exp} />
              ))}
            </div>

            {/* Call to action Finale */}
            <div data-reveal className="text-center mt-16 md:mt-24">
              <Button as="link" href="/esperienze" variant="outline" size="lg">
                Vedi tutte le esperienze →
              </Button>
            </div>
          </div>
        </section>
        
      </div>
    </div>
  );
}
