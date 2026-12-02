// ─── Types ────────────────────────────────────────────────────────────────────

export type Tone = "wine" | "pine";

/** Icone disponibili per i riquadri della scheda servizio */
export type DetailIcon = "clock" | "compass" | "shield" | "boot";

export interface ExperienceDetailCard {
  icon: DetailIcon;
  title: string;
  /** Valore in evidenza (es. "2 ore") */
  value?: string;
  /** Pill con calendario sotto al valore (es. periodo di disponibilità) */
  period?: string;
  /** Paragrafo descrittivo, separato da un filetto */
  description?: string;
  items?: string[];
}

export interface PriceOption {
  label: string;
  tone: Tone;
  price: string;
  unit: string;
  condition: string;
  description: string;
}

export interface ExperiencePricing {
  title: string;
  /** 1 opzione → layout centrato; 2 opzioni → due colonne */
  options: PriceOption[];
  note: string;
  source: string;
}

/** Icone delle righe "scheda" di una proposta */
export type FactIcon = "pin" | "user" | "level" | "age" | "weight" | "group" | "calendar";

export interface ProposalFact {
  icon: FactIcon;
  label: string;
  value: string;
}

/** Dato in grande, a colpo d'occhio (es. "2 ore" / "Durata") */
export interface ProposalHighlight {
  value: string;
  label: string;
}

/**
 * Una passeggiata dentro una stessa esperienza. Se un'esperienza ha `proposals`,
 * la pagina le mostra una per sezione al posto dei riquadri generici.
 */
export interface ExperienceProposal {
  id: string;
  number: string;
  title: string;
  tagline: string;
  /** Paragrafo opzionale sotto il sottotitolo */
  description?: string;
  badge: string;
  image: { src: string; alt: string };
  highlights: ProposalHighlight[];
  facts: ProposalFact[];
  whatsappMessage: string;
}

export type ExperienceSlug = "in-pineta" | "in-pineta-e-spiaggia" | "per-esperti";

export interface ExperienceDetail {
  slug: ExperienceSlug;
  title: string;
  subtitle: string;
  headerBadges: { label: string; tone: Tone }[];
  /** Paragrafo opzionale sotto al titolo */
  intro?: string;
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogImageAlt?: string;
  };
  /** Anteprima usata nella sezione "Altri percorsi" delle altre esperienze */
  teaser: {
    title: string;
    subtitle: string;
    badge: string;
  };
  heroImage: { src: string; alt: string };
  overview: { lead: string; paragraphs: string[] };
  pricing?: ExperiencePricing;
  /** Più passeggiate nella stessa esperienza (sezioni dedicate) */
  proposals?: {
    eyebrow: string;
    title: string;
    items: ExperienceProposal[];
    /** Titoli della sezione con i riquadri comuni a tutte le proposte */
    sharedEyebrow: string;
    sharedTitle: string;
  };
  details: ExperienceDetailCard[];
  video: { src: string; poster: string; caption: string; ariaLabel: string };
  gallery: { src: string; alt: string }[];
  cta: { eyebrow: string; title: string; text: string };
  whatsappMessage: string;
}

// ─── Testi comuni ─────────────────────────────────────────────────────────────

const ABBIGLIAMENTO_STANDARD: ExperienceDetailCard = {
  icon: "boot",
  title: "Abbigliamento consigliato",
  items: [
    "Pantaloni lunghi, scarpe chiuse.",
    "Peso massimo 90kg.",
    "Il Centro mette a disposizione i cap obbligatori per tutti.",
  ],
};

// ─── Data ─────────────────────────────────────────────────────────────────────

export const EXPERIENCES_DETAILS: Record<ExperienceSlug, ExperienceDetail> = {
  "in-pineta": {
    slug: "in-pineta",
    title: "Pineta",
    subtitle: "Un’ora a passo, adatta anche a principianti",
    headerBadges: [{ label: "Durata 1 Ora", tone: "wine" }],
    seo: {
      title: "Pineta | Passeggiata a cavallo in Maremma",
      description:
        "Passeggiata a passo di 1 ora nella Pineta del Tombolo a Marina di Grosseto, con istruttore-guida. Adatta anche a persone non esperte.",
      ogTitle: "Pineta | Cavallo Natura",
      ogDescription:
        "Passeggiata a cavallo di 1 ora, a passo, nella Pineta del Tombolo. Adatta anche a persone non esperte.",
    },
    teaser: {
      title: "Pineta",
      subtitle: "Un’ora a passo nella Pineta del Tombolo",
      badge: "1 Ora",
    },
    heroImage: {
      src: "/pagine-servizi/foto-in-pineta.webp",
      alt: "Escursione guidata a cavallo nella pineta secolare di Marina di Grosseto",
    },
    overview: {
      lead: "Una passeggiata a cavallo di un’ora nella Pineta del Tombolo, con un istruttore-guida e un ritmo tranquillo.",
      paragraphs: [
        "I sentieri sono ombreggiati da pini marittimi secolari. La passeggiata è tutta al passo e lascia il tempo di sentire i profumi della macchia mediterranea.",
        "Una guida resta con voi per tutta l'uscita: va bene sia per chi sale a cavallo per la prima volta, sia per chi vuole un’ora di relax in Maremma.",
      ],
    },
    details: [
      {
        icon: "compass",
        title: "Percorso",
        value: "Pineta del Tombolo",
      },
      {
        icon: "clock",
        title: "Durata",
        value: "1 ora",
      },
      {
        icon: "shield",
        title: "Informazioni",
        items: [
          "Passeggiata rigorosamente a passo nella Pineta del Tombolo.",
          "La passeggiata è adatta a persone non esperte.",
          "Bambini dai 14 anni compiuti.",
          "Sarete accompagnati da un istruttore-guida.",
          "Minimo 2 persone",
        ],
      },
      ABBIGLIAMENTO_STANDARD,
    ],
    video: {
      src: "/videos/esperienze/in-pineta.mp4",
      poster: "/pagine-servizi/foto-in-pineta.webp",
      caption:
        "Il percorso nella Pineta del Tombolo.",
      ariaLabel: "Video della passeggiata a passo di 1 ora nella Pineta del Tombolo",
    },
    gallery: [
      { src: "/gallery/in-pineta/dsc03362.jpg", alt: "Cavaliere al passo tra i pini marittimi della Pineta del Tombolo" },
      { src: "/gallery/in-pineta/dsc04167.jpg", alt: "Luce naturale filtrata tra i rami della pineta durante la passeggiata" },
      { src: "/gallery/in-pineta/dsc04382.jpg", alt: "Binomio cavallo e cavaliere immerso nella macchia mediterranea" },
      { src: "/gallery/in-pineta/dsc03946.jpg", alt: "Passeggiata a cavallo in totale tranquillità nel bosco maremmano" },
    ],
    cta: {
      eyebrow: "Prenotazione",
      title: "Prenota la passeggiata in pineta",
      text: "Scrivici su WhatsApp per verificare la disponibilità della passeggiata di 1 ora e fissare giorno e orario.",
    },
    whatsappMessage:
      "Ciao Cavallo Natura! Vorrei prenotare l'esperienza Pineta. Potete indicarmi le disponibilità?",
  },

  "in-pineta-e-spiaggia": {
    slug: "in-pineta-e-spiaggia",
    title: "Pineta e Spiaggia",
    subtitle: "Due passeggiate private tra pineta e mare",
    headerBadges: [
      { label: "2 Proposte", tone: "wine" },
      { label: "Adatte anche a principianti", tone: "pine" },
    ],
    seo: {
      title: "Pineta e Spiaggia | Passeggiata a cavallo in Maremma",
      description:
        "Due passeggiate private a cavallo a Marina di Grosseto: 2 ore tra la Pineta del Tombolo e un tratto di spiaggia, oppure 2 ore e 45 minuti con 2,5 km di spiaggia libera sulla battigia. Istruttore dedicato, adatte anche a principianti.",
      ogTitle: "Pineta e Spiaggia | Cavallo Natura",
      ogDescription:
        "Scegli la tua passeggiata a cavallo tra la Pineta del Tombolo e il mare: 2 ore oppure 2 ore e 45 minuti in riva al mare, con istruttore dedicato.",
      ogImageAlt: "Pineta e Spiaggia a Marina di Grosseto",
    },
    teaser: {
      title: "In Pineta e Spiaggia",
      subtitle: "Due passeggiate private tra pineta e mare",
      badge: "2 Proposte",
    },
    heroImage: {
      src: "/pagine-servizi/foto-in-pineta-e-spiaggia.webp",
      alt: "Passeggiata privata a cavallo tra la Pineta del Tombolo e la battigia in riva al mare",
    },
    overview: {
      lead: "Una passeggiata a cavallo tra la Pineta del Tombolo e la spiaggia, con un istruttore dedicato e un ritmo tranquillo.",
      paragraphs: [
        "Si parte dai sentieri ombreggiati della Pineta del Tombolo, tra pini marittimi e macchia mediterranea, e si arriva al Mar Tirreno.",
        "Puoi scegliere tra due ore con un tratto di spiaggia libera, oppure due ore e quarantacinque minuti con 2,5 km sulla battigia. In entrambi i casi un istruttore dedicato segue ogni cavaliere.",
      ],
    },
    proposals: {
      eyebrow: "Scegli la tua passeggiata",
      title: "Due passeggiate tra pineta e mare",
      sharedEyebrow: "Valido per entrambe le passeggiate",
      sharedTitle: "Prima di Partire",
      items: [
        {
          id: "passeggiata-2-ore",
          number: "Proposta 01",
          title: "Passeggiata privata a cavallo – 2 ore",
          tagline: "Pineta e breve tratto di spiaggia, adatta anche a principianti",
          badge: "Pineta e spiaggia",
          image: {
            src: "/gallery/in-pineta/dsc03362.jpg",
            alt: "Cavaliere al passo tra i pini marittimi della Pineta del Tombolo",
          },
          highlights: [
            { value: "2 ore", label: "Durata" },
            { value: "1 km", label: "di spiaggia libera" },
          ],
          facts: [
            { icon: "pin", label: "Percorso", value: "Pineta e breve tratto di spiaggia (1 km di spiaggia libera)" },
            { icon: "user", label: "Guida", value: "Istruttore dedicato per l’intera durata" },
            { icon: "level", label: "Livello richiesto", value: "Adatto anche a chi è alla prima esperienza" },
            { icon: "age", label: "Età minima", value: "14 anni" },
            { icon: "weight", label: "Peso massimo", value: "90 kg" },
            { icon: "group", label: "Partecipanti ideali", value: "Coppie o piccoli gruppi di amici" },
          ],
          whatsappMessage:
            "Ciao Cavallo Natura! Vorrei prenotare la passeggiata privata da 2 ore (pineta e breve tratto di spiaggia). Potete indicarmi le disponibilità?",
        },
        {
          id: "passeggiata-2-ore-45-minuti",
          number: "Proposta 02",
          title: "Passeggiata privata a cavallo – 2 ore e 45 minuti, in riva al mare",
          tagline: "Più tempo in riva al mare, adatta anche a principianti",
          badge: "Più mare",
          image: {
            src: "/gallery/in-riva-al-mare/dsc04964.jpg",
            alt: "Binomio a cavallo in riva al mare al tramonto",
          },
          highlights: [
            { value: "2 h 45", label: "Durata" },
            { value: "2,5 km", label: "sulla battigia" },
            { value: "20 set – 20 mag", label: "Periodo" },
          ],
          facts: [
            { icon: "pin", label: "Percorso", value: "Pineta e 2,5 km di spiaggia libera, da percorrere sulla battigia" },
            { icon: "user", label: "Guida", value: "Istruttore dedicato per l’intera durata" },
            { icon: "level", label: "Livello richiesto", value: "Adatto anche a chi è alla prima esperienza" },
            { icon: "age", label: "Età minima", value: "14 anni" },
            { icon: "weight", label: "Peso massimo", value: "90 kg" },
            { icon: "group", label: "Partecipanti ideali", value: "Coppie o piccoli gruppi di amici" },
          ],
          whatsappMessage:
            "Ciao Cavallo Natura! Vorrei prenotare la passeggiata privata da 2 ore e 45 minuti in riva al mare. Potete indicarmi le disponibilità?",
        },
      ],
    },
    details: [ABBIGLIAMENTO_STANDARD],
    video: {
      src: "/videos/esperienze/in-pineta-e-spiaggia.mp4",
      poster: "/pagine-servizi/foto-in-pineta-e-spiaggia.webp",
      caption:
        "Il percorso lungo la battigia.",
      ariaLabel: "Video delle passeggiate a cavallo tra la pineta e il mare",
    },
    gallery: [
      { src: "/gallery/in-riva-al-mare/dsc04792.jpg", alt: "Passeggiata a cavallo in riva al mare" },
      { src: "/gallery/in-riva-al-mare/dsc05294.jpg", alt: "Cavallo e cavaliere a pochi passi dalle onde" },
      { src: "/gallery/in-riva-al-mare/dsc05390.jpg", alt: "Cavaliere a cavallo sulla spiaggia" },
      { src: "/gallery/in-riva-al-mare/dsc06470.jpg", alt: "Colori caldi del tramonto sulla spiaggia di Marina di Grosseto" },
    ],
    cta: {
      eyebrow: "Prenotazione",
      title: "Prenota la passeggiata tra pineta e mare",
      text: "Scrivici su WhatsApp e scegli tra la passeggiata di 2 ore e quella di 2 ore e 45 minuti. Fissiamo insieme data e orario.",
    },
    whatsappMessage:
      "Ciao Cavallo Natura! Vorrei prenotare una passeggiata Pineta e Spiaggia. Potete indicarmi le disponibilità e le differenze tra le due proposte?",
  },

  "per-esperti": {
    slug: "per-esperti",
    title: "Escursione per Esperti",
    subtitle: "Passo, trotto e galoppo, per chi ha già esperienza",
    headerBadges: [
      { label: "Cavalieri Esperti", tone: "wine" },
      { label: "2 Proposte", tone: "pine" },
    ],
    seo: {
      title: "Escursioni a Cavallo per Esperti e Galoppo in Spiaggia",
      description:
        "Sei un cavaliere esperto? Scegli tra un'escursione di un'intera giornata a Diaccia Botrona e una passeggiata privata di 2 ore tra la pineta e la spiaggia, in Maremma.",
      ogTitle: "Escursioni a Cavallo per Esperti e Galoppo in Spiaggia | Cavallo Natura",
      ogDescription:
        "Sei un cavaliere esperto? Scegli tra un'escursione di un'intera giornata a Diaccia Botrona e una passeggiata privata di 2 ore tra la pineta e la spiaggia, in Maremma.",
    },
    teaser: {
      title: "Escursione per Esperti",
      subtitle: "Passo, trotto e galoppo, per chi ha già esperienza",
      badge: "Avanzato",
    },
    heroImage: {
      src: "/esperienze-a-cavallo/foto-pagina-esperti.jpg",
      alt: "Cavaliere esperto al galoppo sulla battigia al tramonto, con il mare e l'orizzonte sullo sfondo",
    },
    overview: {
      lead: "Per chi ha già esperienza in sella: una giornata intera a Diaccia Botrona oppure una passeggiata di 2 ore tra pineta e spiaggia.",
      paragraphs: [
        "Il percorso alterna tratti al passo a momenti di trotto e galoppo e chiede intesa e ascolto tra cavaliere e cavallo.",
        "Si attraversa la pineta fino al litorale, dove si può galoppare in riva al mare in sicurezza e nel rispetto del benessere dell'animale.",
      ],
    },
    proposals: {
      eyebrow: "Scegli la tua escursione",
      title: "Due escursioni per esperti",
      sharedEyebrow: "Valido per entrambe le proposte",
      sharedTitle: "Prima di Partire",
      items: [
        {
          id: "diaccia-botrona-giornata-intera",
          number: "Proposta 01",
          title: "Escursione di un'intera giornata a Diaccia Botrona",
          tagline: "Intera giornata con sosta, per cavalieri esperti",
          badge: "Intera giornata",
          image: {
            src: "/gallery/per-esperti/1.jpg",
            alt: "Due cavalieri al galoppo sulla spiaggia con il mare sullo sfondo",
          },
          highlights: [
            { value: "5–6 ore", label: "Durata" },
            { value: "2–4", label: "Partecipanti" },
            { value: "ott – mar", label: "Periodo" },
          ],
          facts: [
            { icon: "pin", label: "Percorso", value: "Diaccia Botrona" },
            { icon: "pin", label: "Partenza", value: "Cavallonatura – Marina di Grosseto" },
            { icon: "level", label: "Adatto a", value: "Cavalieri Esperti" },
            { icon: "level", label: "Andature", value: "Passo, trotto, galoppo" },
            { icon: "calendar", label: "Periodo", value: "Ottobre – marzo (ideale per avvistare uccelli migratori)" },
            { icon: "group", label: "Partecipanti", value: "2–4 persone" },
            { icon: "age", label: "Età minima", value: "14 anni" },
            { icon: "weight", label: "Peso massimo", value: "90 kg" },
          ],
          whatsappMessage:
            "Ciao Cavallo Natura! Sono un cavaliere esperto e vorrei prenotare l'escursione di un'intera giornata a Diaccia Botrona. Potete indicarmi le disponibilità?",
        },
        {
          id: "passeggiata-2-ore-per-esperti",
          number: "Proposta 02",
          title: "Passeggiata privata a cavallo – 2 ore (per esperti)",
          tagline: "Pineta del Tombolo e un suggestivo tratto di spiaggia",
          description:
            "Una cavalcata tra la Pineta del Tombolo e un tratto di spiaggia, con una guida esperta.",
          badge: "2 ore",
          image: {
            src: "/gallery/in-riva-al-mare/dsc05382.jpg",
            alt: "Amazzone su un cavallo grigio che attraversa la battigia al tramonto",
          },
          highlights: [
            { value: "2 ore", label: "Durata" },
            { value: "1 km", label: "di spiaggia libera" },
          ],
          facts: [
            { icon: "pin", label: "Percorso", value: "Pineta e breve tratto di spiaggia (circa 1 km di spiaggia libera)" },
            { icon: "user", label: "Guida", value: "Istruttore dedicato per l’intera durata" },
            {
              icon: "level",
              label: "Livello richiesto",
              value:
                "Adatto a persone con esperienza. Le andature vengono stabilite dall’istruttore in base all’assetto e alla sicurezza del cliente: se non idoneo ad andature più avanzate, l’istruttore valuterà la modalità più adatta",
            },
            { icon: "age", label: "Età minima", value: "14 anni" },
            { icon: "weight", label: "Peso massimo", value: "90 kg" },
            { icon: "group", label: "Partecipanti ideali", value: "Coppie o piccoli gruppi di amici" },
          ],
          whatsappMessage:
            "Ciao Cavallo Natura! Vorrei prenotare la passeggiata privata da 2 ore per esperti (pineta e breve tratto di spiaggia). Potete indicarmi le disponibilità?",
        },
      ],
    },
    details: [ABBIGLIAMENTO_STANDARD],
    video: {
      src: "/videos/esperienze/per-esperti.mp4",
      poster: "/esperienze-a-cavallo/per-esperti.jpeg",
      caption:
        "Il galoppo lungo il litorale della Maremma Toscana.",
      ariaLabel: "Video delle escursioni a cavallo per esperti",
    },
    gallery: [
      { src: "/esperienze-a-cavallo/per-esperti.jpeg", alt: "Cavaliere esperto al galoppo lungo il litorale maremmano" },
      { src: "/gallery/per-esperti/2.jpeg", alt: "Binomio cavallo e cavaliere in piena sintonia durante un'uscita avanzata" },
      { src: "/gallery/in-riva-al-mare/in-riva-al-mare-2.jpg", alt: "Cavallo sulla battigia con il Mar Tirreno all'orizzonte" },
      { src: "/gallery/in-pineta/3.jpg", alt: "Sentiero tecnico nella Pineta del Tombolo percorso a cavallo" },
    ],
    cta: {
      eyebrow: "Escursione per esperti",
      title: "Prenota l'escursione per esperti",
      text: "Scrivici su WhatsApp per verificare le disponibilità o chiedere informazioni. Ti aiutiamo a scegliere il cavallo e l'orario più adatti a te.",
    },
    whatsappMessage:
      "Ciao Cavallo Natura! Sono un cavaliere esperto e vorrei prenotare l'Escursione per Esperti. Potete indicarmi le disponibilità?",
  },
};

export const EXPERIENCE_SLUGS = Object.keys(EXPERIENCES_DETAILS) as ExperienceSlug[];

export function getExperienceBySlug(slug: string): ExperienceDetail | undefined {
  return (EXPERIENCE_SLUGS as string[]).includes(slug)
    ? EXPERIENCES_DETAILS[slug as ExperienceSlug]
    : undefined;
}
