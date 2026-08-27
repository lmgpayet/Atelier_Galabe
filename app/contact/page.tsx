import type { Metadata } from "next";
import { Suspense } from "react";
import PrecommandeForm from "@/components/PrecommandeForm";

export const metadata: Metadata = {
  title: "Contact & Précommande — Atelier Galabé",
  description:
    "Précommandez une pièce Atelier Galabé ou contactez l'atelier pour une création personnalisée, par formulaire ou WhatsApp.",
};

export default function ContactPage() {
  return (
    <section className="container-galabe grid gap-16 py-20 lg:grid-cols-2 sm:py-28">
      <div>
        <p className="kicker">Contact & précommande</p>
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl">
          Parlons de votre pièce
        </h1>
        <p className="mt-6 max-w-md leading-relaxed text-roche/70">
          Remplissez le formulaire ci-contre pour précommander une pièce ou
          demander une création personnalisée. Je vous recontacte
          personnellement pour confirmer les détails — aucun paiement n'est
          demandé à cette étape.
        </p>

        <div className="mt-10 space-y-4">
          <a
            href="https://wa.me/262600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-roche/10 bg-white/40 px-5 py-4 transition-colors duration-300 hover:border-[#25D366]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]">
              <svg viewBox="0 0 32 32" className="h-5 w-5 fill-white" aria-hidden="true">
                <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.7 4.607 1.905 6.472L4 29l7.72-1.865A11.93 11.93 0 0 0 16.001 27C22.629 27 28 21.627 28 15S22.629 3 16.001 3Z" />
              </svg>
            </span>
            <span>
              <span className="block text-sm font-medium">Écrire sur WhatsApp</span>
              <span className="block text-xs text-roche/50">Réponse rapide, du lundi au samedi</span>
            </span>
          </a>

          <a
            href="mailto:contact@ateliergalabe.re"
            className="flex items-center gap-3 rounded-2xl border border-roche/10 bg-white/40 px-5 py-4 transition-colors duration-300 hover:border-terracotta"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-roche text-ecru">
              @
            </span>
            <span>
              <span className="block text-sm font-medium">contact@ateliergalabe.re</span>
              <span className="block text-xs text-roche/50">Pour toute question détaillée</span>
            </span>
          </a>
        </div>
      </div>

      <div className="rounded-[2rem] border border-roche/10 bg-white/50 p-8 sm:p-10">
        <Suspense fallback={null}>
          <PrecommandeForm />
        </Suspense>
      </div>
    </section>
  );
}
