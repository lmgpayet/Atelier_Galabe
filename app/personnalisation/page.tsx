import type { Metadata } from "next";
import Link from "next/link";
import MaterialSwatch from "@/components/MaterialSwatch";
import { materials } from "@/lib/materials";
import { finitions } from "@/lib/products";

export const metadata: Metadata = {
  title: "Personnalisation — Atelier Galabé",
  description:
    "Prénom, nom, date ou petit mot gravé : personnalisez votre pièce Atelier Galabé, façonnée à la main à La Réunion.",
};

const steps = [
  {
    title: "1. Choisissez votre pièce",
    text: "Le Galet, Le Plateau ou L'Écrin — sélectionnez la forme qui vous inspire.",
  },
  {
    title: "2. Sélectionnez la matière",
    text: "Roche, Sable, Lagon, Corail ou Terracotta, et la finition, lisse satinée ou naturelle mate.",
  },
  {
    title: "3. Confiez-nous votre mot",
    text: "Un prénom, une date, une initiale ou un petit mot — nous l'inscrivons avec soin sur votre pièce.",
  },
  {
    title: "4. Nous vous recontactons",
    text: "Nous confirmons ensemble les détails avant de façonner votre création.",
  },
];

export default function PersonnalisationPage() {
  return (
    <>
      <section className="container-galabe grid items-center gap-14 pb-20 pt-20 lg:grid-cols-2 sm:pt-28">
        <div>
          <p className="kicker">Sur-mesure</p>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl">
            Une pièce qui porte votre histoire
          </h1>
          <p className="mt-6 leading-relaxed text-roche/70">
            Offrir un prénom gravé, une date à ne jamais oublier, ou simplement
            un mot doux — chaque personnalisation transforme une pièce
            minérale en un objet chargé de sens.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-terracotta px-8 py-4 text-sm uppercase tracking-[0.2em] text-ecru transition-transform duration-300 ease-soft hover:scale-105"
          >
            Demander ma personnalisation
          </Link>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-gradient-to-br from-lagon/30 via-ecru to-sable/50">
          <div className="grain-overlay pointer-events-none absolute inset-0" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <p className="font-script text-4xl text-terracotta">Émile</p>
            <p className="text-xs uppercase tracking-[0.3em] text-roche/50">
              03 . 09 . 2023
            </p>
          </div>
        </div>
      </section>

      {/* Options */}
      <section className="bg-white/30 py-20 sm:py-28">
        <div className="container-galabe">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kicker">Options</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Composez votre pièce
            </h2>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            <div>
              <p className="kicker text-roche/50">Couleur</p>
              <div className="mt-5 flex flex-wrap gap-4">
                {materials.map((m) => (
                  <div key={m.key} className="flex flex-col items-center gap-2">
                    <MaterialSwatch material={m.key} />
                    <span className="text-xs text-roche/60">{m.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="kicker text-roche/50">Finition</p>
              <ul className="mt-5 space-y-3">
                {finitions.map((f) => (
                  <li
                    key={f}
                    className="rounded-xl border border-roche/10 px-4 py-3 text-sm"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="kicker text-roche/50">Gravure</p>
              <ul className="mt-5 space-y-3 text-sm text-roche/70">
                <li className="rounded-xl border border-roche/10 px-4 py-3">
                  Prénom ou nom
                </li>
                <li className="rounded-xl border border-roche/10 px-4 py-3">
                  Date importante
                </li>
                <li className="rounded-xl border border-roche/10 px-4 py-3">
                  Petit mot (facultatif)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="container-galabe py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="kicker">Comment ça marche</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            De l'idée à la pièce
          </h2>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="relative pl-2">
              <p className="font-serif text-4xl text-terracotta/40">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-serif text-xl">
                {s.title.replace(/^\d+\.\s*/, "")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-roche/60">
                {s.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-roche px-9 py-4 text-sm uppercase tracking-[0.2em] text-ecru transition-transform duration-300 ease-soft hover:scale-105 hover:bg-terracotta"
          >
            Démarrer ma personnalisation
          </Link>
        </div>
      </section>
    </>
  );
}
