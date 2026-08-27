import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import MaterialSwatch from "@/components/MaterialSwatch";
import { products } from "@/lib/products";
import { materials } from "@/lib/materials";

export const metadata: Metadata = {
  title: "Collection — Atelier Galabé",
  description:
    "Découvrez Le Galet, Le Plateau et L'Écrin, nos pièces minérales faites main, disponibles en précommande.",
};

export default function CollectionPage() {
  return (
    <>
      <section className="container-galabe pb-16 pt-20 text-center sm:pt-28">
        <p className="kicker">La collection</p>
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl">
          Des pièces façonnées une à une
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-roche/70">
          Chaque objet est coulé, poncé et fini à la main dans l'atelier.
          Disponibles en cinq matières, avec ou sans personnalisation.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {materials.map((m) => (
            <div key={m.key} className="flex items-center gap-2">
              <MaterialSwatch material={m.key} size="sm" />
              <span className="text-xs uppercase tracking-[0.15em] text-roche/60">
                {m.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="container-galabe pb-28">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="bg-white/30 py-20">
        <div className="container-galabe flex flex-col items-center gap-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Une envie de personnalisation ?
          </h2>
          <p className="max-w-xl text-roche/70">
            Prénom, date, petit mot — toutes nos pièces peuvent devenir
            uniques.
          </p>
          <Link
            href="/personnalisation"
            className="rounded-full border border-roche/20 px-7 py-3 text-sm uppercase tracking-[0.15em] transition-colors duration-300 hover:border-terracotta hover:text-terracotta"
          >
            Découvrir la personnalisation
          </Link>
        </div>
      </section>
    </>
  );
}
