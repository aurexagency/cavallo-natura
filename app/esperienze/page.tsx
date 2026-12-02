import { Metadata } from "next";
import ExperienceCard, { ExperienceCardProps } from "@/components/ui/ExperienceCard";

// 1. SEO on-page: Esportazione dell'oggetto metadata
export const metadata: Metadata = {
  title: "Passeggiate a Cavallo a Marina di Grosseto | Esperienze",
  description: "Passeggiate a cavallo a Marina di Grosseto: in pineta, in riva al mare e percorsi per esperti.",
};

// 2. Struttura Dati Tipizzata: Array di esperienze
const experiencesData: ExperienceCardProps[] = [
  {
    title: "Pineta",
    description: "Una passeggiata rigorosamente a passo nella Pineta del Tombolo. Con istruttore-guida, adatta anche a persone non esperte.",
    // Foto 4:3 come la card: nessun ritaglio, il soggetto resta al centro
    imageSrc: "/gallery/in-pineta/4.jpg",
    imageAlt: "Cavaliere su un cavallo grigio lungo un sentiero nella Pineta del Tombolo - Cavallo Natura",
    href: "/esperienze/in-pineta",
    badge: "1 Ora",
  },
  {
    title: "Pineta e Spiaggia",
    description: "Due passeggiate private tra la Pineta del Tombolo e il mare: 2 ore, oppure 2 ore e 45 minuti con 2,5 km di spiaggia libera sulla battigia. Con istruttore dedicato, adatte anche a principianti.",
    // Foto 4:3 come la card: nessun ritaglio, il soggetto resta al centro
    imageSrc: "/gallery/in-riva-al-mare/in-riva-al-mare-4.jpg",
    imageAlt: "Amazzone su un cavallo bianco in riva al mare - Cavallo Natura",
    href: "/esperienze/in-pineta-e-spiaggia",
    badge: "2 Proposte",
  },
  {
    title: "Per esperti",
    description: "Escursioni con passo, trotto e galoppo per chi ha già esperienza, tra pineta e spiaggia.",
    imageSrc: "/esperienze-a-cavallo/foto-pagina-esperti.jpg",
    imageAlt: "Cavaliere esperto al galoppo sulla battigia al tramonto, con il mare e l'orizzonte sullo sfondo",
    href: "/esperienze/per-esperti",
    badge: "Avanzato",
  },
  {
    title: "I servizi elite",
    description: "Calici al tramonto, proposte di matrimonio, servizi fotografici e riprese con drone.",
    imageSrc: "/pagine-servizi/servizio-elite-riquadro.webp",
    imageAlt: "Servizi elite a cavallo - Cavallo Natura",
    href: "/servizi-elite",
  }
];

export default function EsperienzePage() {
  return (
    // 3. Layout e Sfondo: Sfondo var(--color-sand) (il <main> è nel layout)
    <div className="min-h-screen bg-[var(--color-sand)] pt-32 pb-32 md:py-40">
      
      {/* 4. Spaziatura 'Breathtaking': py-24, gap-12, ampi margini */}
      <section className="container mx-auto px-4 md:px-8">
        
        {/* Intestazione della pagina */}
        <header data-reveal className="max-w-4xl mx-auto text-center mb-20 md:mb-24 flex flex-col gap-4">
          <span className="block font-sans text-lg md:text-xl text-[var(--color-wine)] font-medium tracking-wide">
            Esperienze a cavallo
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-[var(--color-wine)] leading-tight">
            Passeggiate a cavallo a Marina di Grosseto
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-saddle)] leading-relaxed font-medium mt-4">
            Dalla passeggiata a passo in pineta all'escursione in riva al mare, fino ai percorsi per esperti: scegli quello adatto al tuo livello.
          </p>
        </header>

        {/* Griglia Responsive: 1 colonna mobile, 2 tablet, 3 desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {experiencesData.map((experience, index) => (
            // 5. Riutilizzo del componente ExperienceCard
            <ExperienceCard
              key={index}
              {...experience}
            />
          ))}
        </div>

      </section>
    </div>
  );
}
