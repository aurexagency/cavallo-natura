import { Metadata } from 'next';
import Image from 'next/image';
import Button from '@/components/ui/Button';

// 1. Architettura Semantica e SEO: Esportazione Metadata nativo
export const metadata: Metadata = {
  title: 'Chi Siamo | Centro Equestre Grosseto',
  description: 'Cavallo Natura è un centro equestre di famiglia a Marina di Grosseto, vicino alla pineta del Tombolo. Passeggiate a cavallo, pensione e servizi per ogni livello.',
};

const bodyText = "text-[var(--color-saddle)] text-lg md:text-xl leading-relaxed flex flex-col gap-6";
const heading = "font-[family-name:var(--font-display)] text-4xl md:text-6xl text-[var(--color-wine)] leading-tight";
const eyebrow = "block font-sans text-lg md:text-xl text-[var(--color-wine)] mb-3 font-medium tracking-wide";
const photoFrame = "relative w-full overflow-hidden rounded-[var(--radius-card)] shadow-2xl";

export default function ChiSiamoPage() {
  return (
    <div className="min-h-screen bg-[var(--color-sand)] pt-32 pb-32 overflow-x-hidden flex flex-col gap-24 md:gap-40">

      {/* SEZIONE 1: chi siamo, testo a sinistra e foto a destra */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-center">
          <div data-reveal className="flex flex-col gap-8 md:gap-10">
            <header>
              <span className={eyebrow}>Chi siamo</span>
              <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-7xl text-[var(--color-wine)] leading-tight">
                Un centro equestre di famiglia a Marina di Grosseto
              </h1>
            </header>

            <div className={bodyText}>
              <p>
                <strong>Cavallo Natura</strong> è gestito da una famiglia. Ognuno si occupa di una parte: la cura dei cavalli, le passeggiate, l&apos;accoglienza, il rispetto dell&apos;ambiente.
              </p>
              <p>
                Accoglienza semplice e attenzione per ogni ospite: è così che lavoriamo ogni giorno.
              </p>
            </div>

            <div className="mt-2">
              <Button as="link" href="/contatti" variant="outline">
                Scrivici per informazioni &rarr;
              </Button>
            </div>
          </div>

          <div data-reveal className={`${photoFrame} aspect-[4/5] max-w-md lg:max-w-none mx-auto w-full`}>
            <Image
              src="/gallery/in-pineta/dsc04167.jpg"
              alt="Amazzone su un cavallo bianco nella pineta del Tombolo"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* SEZIONE 2: il luogo, foto a sinistra e testo a destra (sfondo crema) */}
      <section className="bg-[var(--color-cn-cream)] py-24 md:py-32 lg:py-40">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div data-reveal className={`${photoFrame} aspect-[4/3] order-last lg:order-first`}>
              <Image
                src="/gallery/in-pineta/1.jpg"
                alt="Cavaliere su un sentiero tra la macchia mediterranea"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>

            <div data-reveal className="flex flex-col gap-8">
              <h2 className={heading}>Tra la pineta del Tombolo e il mare</h2>
              <div className={bodyText}>
                <p>
                  Il maneggio è vicino a Grosseto, a pochi passi dalla <strong className="text-[var(--color-pine)]">Pineta del Tombolo</strong> e dalle spiagge della costa tirrenica. Da qui partono tutte le nostre passeggiate a cavallo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEZIONE 3: come lavoriamo, solo testo su due colonne */}
      <section className="container mx-auto px-4 md:px-8">
        <div data-reveal className="max-w-6xl mx-auto flex flex-col gap-10 md:gap-14">
          <header className="max-w-3xl">
            <span className={eyebrow}>Come lavoriamo</span>
            <h2 className={heading}>Ogni attività segue i ritmi del cavallo e della persona</h2>
          </header>

          <div className={`${bodyText} md:grid md:grid-cols-2 md:gap-14`}>
            <p>
              I cavalli vivono liberi nei paddock, in branco, e hanno con le persone un rapporto equilibrato e senza costrizioni.
            </p>
            <p>
              Le escursioni sono a passo tranquillo e adatte anche a chi è alla prima esperienza. <strong>Le guide</strong> accompagnano ogni uscita e conoscono bene il territorio.
            </p>
          </div>

          <div>
            <Button as="link" href="/prenotazioni" variant="outline">
              Prenota una passeggiata
            </Button>
          </div>
        </div>
      </section>

      {/* SEZIONE 4: il territorio, testo a sinistra e foto a destra (sfondo crema) */}
      <section className="bg-[var(--color-cn-cream)] py-24 md:py-32 lg:py-40">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-center">
            <div data-reveal className="flex flex-col gap-8">
              <h2 className={heading}>Boschi, colline e mare</h2>
              <div className={bodyText}>
                <p>
                  Siamo nel cuore della Maremma. Qui si cammina a fianco dei cavalli, tra boschi, colline e tratti di costa, e si ascolta il silenzio.
                </p>
              </div>
            </div>

            <div data-reveal className={`${photoFrame} aspect-[4/3]`}>
              <Image
                src="/gallery/in-riva-al-mare/in-riva-al-mare-4.jpg"
                alt="Amazzone su un cavallo bianco in riva al mare"
                fill
                sizes="(max-width: 1024px) 90vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
