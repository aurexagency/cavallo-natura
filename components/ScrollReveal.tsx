"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
  CustomEase.create("cnOut", "0.23, 1, 0.32, 1");
}

/**
 * Rivela al scroll gli elementi marcati con `data-reveal` (una sola volta).
 *
 *  - `data-reveal`            → fade + salita di 24px, 0.7s; più elementi che
 *                               entrano insieme partono a scalini di 70ms
 *  - `data-reveal-delay="s"`  → ritardo esplicito (coreografia dell'intro)
 *  - `data-reveal-line`       → filetto decorativo che si apre da scaleX 0
 *
 * Lo stato iniziale (opacity 0) è nel CSS sotto `html.js`, così non c'è lampo
 * di contenuto prima dell'idratazione; senza JS il contenuto resta visibile.
 * Con prefers-reduced-motion resta solo un fade da 200ms, senza spostamento.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useGSAP(
    () => {
      // Un elemento annidato in un altro [data-reveal] seguirebbe il genitore
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.parentElement?.closest("[data-reveal]")) el.removeAttribute("data-reveal");
      });

      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const lines = gsap.utils.toArray<HTMLElement>("[data-reveal-line]");
      const mm = gsap.matchMedia();

      /**
       * Rivela ogni elemento non ancora mostrato che ha raggiunto l'88% del
       * viewport o è già stato superato (salto con ancora, ricarica a metà
       * pagina). Usa le posizioni reali, quindi non dipende dal pin della hero.
       */
      const watch = (reveal: (batch: HTMLElement[]) => void) => {
        let pending = [...items];
        let pendingLines = [...lines];

        const sweep = () => {
          const limit = window.innerHeight * 0.88;
          const due = pending.filter((el) => el.getBoundingClientRect().top < limit);
          if (due.length) {
            pending = pending.filter((el) => !due.includes(el));
            reveal(due);
          }
          const dueLines = pendingLines.filter((el) => el.getBoundingClientRect().top < limit);
          if (dueLines.length) {
            pendingLines = pendingLines.filter((el) => !dueLines.includes(el));
            dueLines.forEach(revealLine);
          }
        };

        const trigger = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: sweep,
          onRefresh: sweep,
        });
        sweep();
        return () => trigger.kill();
      };

      const revealLine = (line: HTMLElement) => {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: "50% 50%" },
          { scaleX: 1, duration: 0.6, ease: "cnOut", clearProps: "transform" },
        );
      };

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(items, { y: 24 });
        gsap.set(lines, { scaleX: 0 });

        return watch((batch) => {
          batch.forEach((el, i) => {
            const explicit = el.dataset.revealDelay;
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "cnOut",
              delay: explicit !== undefined ? parseFloat(explicit) : i * 0.07,
              clearProps: "transform",
            });
          });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () =>
        watch((batch) => {
          gsap.to(batch, { opacity: 1, duration: 0.2, ease: "none" });
        }),
      );

      return () => mm.revert();
    },
    { dependencies: [pathname] },
  );

  return null;
}
