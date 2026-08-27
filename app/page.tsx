import Link from "next/link";
import Logo from "@/components/Logo";
import ProductCard from "@/components/ProductCard";
import MaterialSwatch from "@/components/MaterialSwatch";
import { products } from "@/lib/products";
import { materials } from "@/lib/materials";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden bg-ecru px-6 text-center">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(185,106,69,0.08), transparent 55%), radial-gradient(circle at 15% 85%, rgba(86,194,181,0.10), transparent 45%)",
          }}
        />
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-40" />

        <div className="relative animate-fade-up">
          <Logo className="mx-auto h-24 w-auto sm:h-28" />
        </div>

        <h1 className="relative mt-8 animate-fade-up font-serif text-5xl tracking-wide [animation-delay:150ms] sm:text-7xl">
          Atelier Galabé
        </h1>

        <p className="relative mt-6 max-w-xl animate-fade-up text-balance font-serif text-xl italic text-roche/70 [animation-delay:300ms] sm:text-2xl">
          Objets inspirés de la matière, façonnés à La Réunion.
        </p>

        <p className="relative mt-5 animate-fade-up font-script text-3xl text-corail [animation-delay:450ms]">
          Made by Lau
        </p>

        <div className="relative mt-10 animate-fade-up [animation-delay:600ms]">
          <Link
            href="/collection"
            className="inline-block rounded-full bg-roche px-8 py-4 text-sm uppercase tracking-[0.2em] text-ecru transition-transform duration-300 ease-soft hover:scale-105 hover:bg-terracotta"
          >
            Découvrir la collection
          </Link>
        </div>

        <div className="absolute bottom-8 left-1/2 h-14 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-roche/30 to-transparent" />
      </section>

      {/* 5 inspirations */}
      <section className="container-galabe py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="kicker">Nos inspirations</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            Cinq matières, une île
          </h2>
          <p className="mt-5 text-roche/70">
            Chaque pièce puise sa couleur et sa texture dans les paysages de La
            Réunion — du sommet des pitons jusqu'au lagon.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {materials.map((m) => (
            <div
              key={m.key}
              className="flex flex-col items-center gap-4 rounded-2xl p-6 text-center transition-colors duration-300 hover:bg-white/40"
            >
              <MaterialSwatch material={m.key} size="lg" />
              <div>
                <h3 className="font-serif text-xl">{m.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-roche/60">
                  {m.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Produits phares */}
      <section className="bg-white/30 py-24 sm:py-32">
        <div className="container-galabe">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kicker">La collection</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Nos pièces phares
            </h2>
            <p className="mt-5 text-roche/70">
              Trois formes essentielles, façonnées une à une, pensées pour
              durer.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/collection"
              className="inline-block rounded-full border border-roche/20 px-7 py-3 text-sm uppercase tracking-[0.15em] transition-colors duration-300 hover:border-terracotta hover:text-terracotta"
            >
              Voir toute la collection
            </Link>
          </div>
        </div>
      </section>

      {/* Personnalisation */}
      <section className="container-galabe py-24 sm:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br from-sable/60 via-ecru to-corail/30">
            <div className="grain-overlay pointer-events-none absolute inset-0" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-white/50 px-8 py-8 text-center shadow-inner backdrop-blur">
                <p className="font-script text-3xl text-terracotta">Léa</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-roche/50">
                  12.04.2024
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="kicker">Sur-mesure</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Une pièce à votre image
            </h2>
            <p className="mt-5 leading-relaxed text-roche/70">
              Prénom, nom, date ou petit mot gravé — chaque création peut
              devenir une pièce unique, pensée pour marquer un instant ou
              accompagner un cadeau.
            </p>
            <Link
              href="/personnalisation"
              className="mt-8 inline-block rounded-full bg-terracotta px-7 py-3 text-sm uppercase tracking-[0.15em] text-ecru transition-transform duration-300 ease-soft hover:scale-105"
            >
              Personnaliser une pièce
            </Link>
          </div>
        </div>
      </section>

      {/* Fait main à La Réunion */}
      <section className="bg-roche py-24 text-ecru sm:py-32">
        <div className="container-galabe grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="kicker text-ecru/50">Notre univers</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Fait main à La Réunion
            </h2>
            <p className="mt-5 leading-relaxed text-ecru/70">
              Des pièces minérales, élégantes et intemporelles, inspirées des
              paysages de l'île. Façonnées à la main, sans solvant, dans le
              respect de la matière et du temps long de la création.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-4 text-sm text-ecru/80">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-corail" />
                Matières minérales
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-corail" />
                Sans solvant, à base d'eau
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-corail" />
                Fait main
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-corail" />
                Fabriqué à La Réunion
              </li>
            </ul>
            <Link
              href="/a-propos"
              className="mt-8 inline-block text-sm uppercase tracking-[0.15em] text-corail underline underline-offset-4"
            >
              Découvrir l'atelier
            </Link>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(201,131,107,0.25), transparent 60%), linear-gradient(135deg, #2a2a27, #1E1E1C)",
              }}
            />
            <div className="grain-overlay pointer-events-none absolute inset-0" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Logo className="h-28 w-auto opacity-70" tone="light" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="container-galabe py-24 text-center sm:py-32">
        <p className="kicker">Précommande ouverte</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-serif text-4xl sm:text-5xl">
          Réservez dès maintenant une pièce façonnée avec soin
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-roche/70">
          Les premières pièces sont produites en série limitée. Précommandez
          la vôtre, personnalisée ou non — je vous recontacte pour confirmer
          la création.
        </p>
        <Link
          href="/contact"
          className="mt-10 inline-block rounded-full bg-roche px-9 py-4 text-sm uppercase tracking-[0.2em] text-ecru transition-transform duration-300 ease-soft hover:scale-105 hover:bg-terracotta"
        >
          Précommander une pièce
        </Link>
      </section>
    </>
  );
}
