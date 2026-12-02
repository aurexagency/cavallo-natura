import { Metadata } from 'next';
import Image from 'next/image';
import type { ReactNode } from 'react';
import Button from '@/components/ui/Button';
import { ClockIcon, FenceIcon, StableIcon, WheatIcon } from '@/components/icons';

// 1. SEO on-page: Metadata ottimizzato per ricerca locale (B2B e proprietari)
export const metadata: Metadata = {
  title: 'Pensione Cavalli a Grosseto | Maneggio e Scuderia in Maremma',
  description: 'Pensione per cavalli a Marina di Grosseto: box in legno, paddock nel verde, alimentazione personalizzata e personale sempre in struttura.',
};

// 2. Struttura Dati Tipizzata per i Core Services
interface PensionService {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
}

const iconClass = "w-7 h-7";

const pensionServices: PensionService[] = [
  {
    id: "box",
    icon: <StableIcon className={iconClass} />,
    title: "Box in legno",
    description: "Box ampi in legno naturale, areati e sanificati di continuo, per far riposare il cavallo al caldo e al riparo.",
  },
  {
    id: "paddock",
    icon: <FenceIcon className={iconClass} />,
    title: "Paddock all'aperto",
    description: "Grandi spazi verdi dove i cavalli si muovono liberi in sicurezza e stanno in branco.",
  },
  {
    id: "alimentazione",
    icon: <WheatIcon className={iconClass} />,
    title: "Alimentazione su misura",
    description: "Fieno di prima qualità e mangimi scelti in base alle esigenze nutrizionali di ogni cavallo.",
  },
  {
    id: "assistenza",
    icon: <ClockIcon className={iconClass} />,
    title: "Assistenza H24",
    description: "Il personale qualificato vive in struttura e può intervenire a qualsiasi ora.",
  },
];

export default function PensioneCavalliPage() {
  return (
    // Architettura Semantica e Sfondo Brand
    <div className="min-h-screen bg-[var(--color-sand)] pt-32 overflow-x-hidden flex flex-col">

      {/* INTRO: cosa offre la pensione, a sinistra */}
      <section data-reveal className="container mx-auto px-4 md:px-8 py-20 md:py-32 max-w-5xl">
        <span className="block font-sans text-lg md:text-xl text-[var(--color-wine)] mb-6 font-medium tracking-wide">
          Pensione per cavalli
        </span>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-[var(--color-wine)] leading-tight mb-8">
          Una scuderia in Maremma, a Marina di Grosseto
        </h1>
        <p className="text-xl md:text-2xl text-[var(--color-saddle)] leading-relaxed font-light max-w-3xl">
          Il tuo cavallo ha un box in legno e passa la giornata nei paddock, in branco. Il personale vive in struttura e lo segue a ogni ora.
        </p>
      </section>

      {/* MEDIA PERFORMANCE: immagine reale (Zero CLS) */}
      <section className="container mx-auto px-4 md:px-8 pb-24 md:pb-32">
        <div data-reveal className="relative w-full aspect-video md:aspect-[21/9] rounded-[var(--radius-card)] overflow-hidden shadow-2xl">
          <Image
            src="/pensione-per-cavalli/pensione-per-cavalli.jpg"
            alt="Cavallo che pascola in un paddock verde in Maremma"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1200px"
            priority
          />
        </div>
      </section>

      {/* SERVIZI INCLUSI: elenco a righe con icone, senza riquadri */}
      <section className="bg-[var(--color-cn-cream)] py-24 md:py-40">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <header data-reveal className="max-w-3xl mb-14 md:mb-20">
            <span className="block font-sans text-lg text-[var(--color-wine)] mb-4 font-medium tracking-wide">
              Servizi inclusi
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-[var(--color-wine)] leading-tight">
              Cosa include la pensione
            </h2>
          </header>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12" role="list">
            {pensionServices.map((service) => (
              <li
                key={service.id}
                data-reveal
                className="flex gap-6 border-t border-[var(--color-saddle)]/20 pt-8"
              >
                <span
                  className="flex items-center justify-center w-14 h-14 shrink-0 rounded-full bg-[var(--color-sand)] text-[var(--color-wine)] border border-[var(--color-wine)]/15"
                  aria-hidden="true"
                >
                  {service.icon}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-2xl md:text-3xl text-[var(--color-wine)] font-medium">
                    {service.title}
                  </h3>
                  <p className="text-[var(--color-saddle)] text-lg leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* COME VIVONO I CAVALLI: titolo a sinistra, testo a destra */}
      <section className="py-24 md:py-40">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20">
            <header data-reveal>
              <span className="block font-sans text-lg text-[var(--color-wine)] mb-4 font-medium tracking-wide">
                Come li teniamo
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-[var(--color-wine)] leading-tight">
                Come vivono i cavalli da noi
              </h2>
            </header>

            <div data-reveal className="text-[var(--color-saddle)] text-lg md:text-xl leading-relaxed flex flex-col gap-8">
              <p>
                Un cavallo ha bisogno di <strong className="text-[var(--color-pine)]">spazi ampi e puliti</strong> e di un ritmo di vita disteso: è la base della sua salute fisica e del suo equilibrio.
              </p>
              <p>
                Nella scuderia i cavalli vivono in branco: interagiscono, si muovono in grandi spazi verdi e hanno una vita serena e stimolante. Trattiamo ogni ospite come tratteremmo i nostri animali.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION FINALE (bg-pine e testo contrasto) */}
      <section className="bg-[var(--color-pine)] py-24 md:py-32 text-center text-[var(--color-cn-cream)]">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl flex flex-col items-center gap-10">
          <h2 className="font-display text-4xl md:text-6xl leading-tight text-white">
            Vieni a vedere la scuderia
          </h2>
          <p className="text-lg md:text-xl font-light leading-relaxed text-[var(--color-cn-cream)]/90">
            Puoi visitare le scuderie e i paddock prima di scegliere. Fissiamo insieme giorno e orario.
          </p>

          <div className="mt-6">
            <Button
              as="link"
              href="/contatti"
              variant="outline"
              className="!border-white !text-white hover:!bg-white hover:!text-[var(--color-pine)] text-sm md:text-base px-8 py-4"
            >
              Prenota una visita
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
