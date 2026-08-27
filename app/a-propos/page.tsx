import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import { materials } from "@/lib/materials";
import MaterialSwatch from "@/components/MaterialSwatch";

export const metadata: Metadata = {
  title: "À propos — Atelier Galabé",
  description:
    "L'histoire d'Atelier Galabé, un atelier d'objets minéraux faits main à La Réunion, entre roche, sable et lagon.",
};

const values = [
  { title: "Matières minérales", text: "Des matériaux bruts, choisis pour leur authenticité." },
  { title: "Sans solvant, à base d'eau", text: "Un procédé respectueux, pensé pour durer." },
  { title: "Fait main", text: "Chaque pièce est unique, façonnée geste après geste." },
  { title: "Fabriqué à La Réunion", text: "Un ancrage local, du paysage à l'atelier." },
  { title: "Durable & intemporel", text: "Des objets pensés pour traverser le temps." },
];

export default function AProposPage() {
  return (
    <>
      <section className="container-galabe grid items-center gap-14 pb-20 pt-20 lg:grid-cols-2 sm:pt-28">
        <div>
          <p className="kicker">Notre histoire</p>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl">
            Née du regard porté sur l'île
          </h1>
          <p className="mt-6 leading-relaxed text-roche/70">
            Atelier Galabé est né d'une envie simple : donner une forme durable
            aux paysages qui m'entourent. La roche des remparts, le sable fin
            du littoral, le calme du lagon, la délicatesse du corail, la
            chaleur de la terracotta — chaque matière raconte un fragment de
            La Réunion.
          </p>
          <p className="mt-4 leading-relaxed text-roche/70">
            Depuis l'atelier, je façonne à la main de petites pièces minérales,
            pensées pour accompagner le quotidien : un vide-poche, un plateau,
            un écrin. Des objets sobres, intemporels, qui peuvent aussi
            devenir uniques grâce à la personnalisation.
          </p>
          <p className="mt-6 font-script text-3xl text-corail">Made by Lau</p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full border border-roche/20 px-7 py-3 text-sm uppercase tracking-[0.15em] transition-colors duration-300 hover:border-terracotta hover:text-terracotta"
          >
            Me contacter
          </Link>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-roche">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 70% 20%, rgba(201,131,107,0.25), transparent 55%)",
            }}
          />
          <div className="grain-overlay pointer-events-none absolute inset-0" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Logo className="h-32 w-auto" tone="light" />
          </div>
        </div>
      </section>

      {/* Inspirations */}
      <section className="bg-white/30 py-20 sm:py-28">
        <div className="container-galabe">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kicker">Nos inspirations</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              La roche, le lagon, le sable
            </h2>
            <p className="mt-5 text-roche/70">
              Fait main. Local. Durable.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {materials.map((m) => (
              <div
                key={m.key}
                className="flex flex-col items-center gap-3 rounded-2xl p-5 text-center"
              >
                <MaterialSwatch material={m.key} size="lg" />
                <h3 className="font-serif text-lg">{m.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="container-galabe py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="kicker">Nos engagements</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            Une fabrication en conscience
          </h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-roche/10 p-6 text-center"
            >
              <h3 className="font-serif text-lg">{v.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-roche/60">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-roche py-20 text-center text-ecru sm:py-28">
        <div className="container-galabe">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Une question, une envie particulière ?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ecru/70">
            Écrivez-moi, je réponds personnellement à chaque message.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-corail px-8 py-4 text-sm uppercase tracking-[0.2em] text-roche transition-transform duration-300 ease-soft hover:scale-105"
          >
            Écrire à l'atelier
          </Link>
        </div>
      </section>
    </>
  );
}
