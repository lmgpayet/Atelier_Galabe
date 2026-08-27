import Link from "next/link";
import { Product } from "@/lib/products";
import ProductVisual from "@/components/ProductVisual";
import MaterialSwatch from "@/components/MaterialSwatch";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white/40 ring-1 ring-roche/10 transition-shadow duration-500 ease-soft hover:shadow-[0_30px_60px_-30px_rgba(30,30,28,0.4)]">
      <ProductVisual
        slug={product.slug}
        material={product.materials[0]}
        className="aspect-[4/5] w-full transition-transform duration-700 ease-soft group-hover:scale-[1.02]"
      />
      <div className="flex flex-1 flex-col gap-4 p-7">
        <div>
          <p className="kicker text-terracotta/80">{product.tagline}</p>
          <h3 className="mt-1 font-serif text-2xl">{product.name}</h3>
        </div>
        <p className="text-sm leading-relaxed text-roche/70">
          {product.description}
        </p>

        <div className="flex items-center gap-2">
          {product.materials.map((m) => (
            <MaterialSwatch key={m} material={m} size="sm" />
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="text-lg">{product.price} €</p>
            <p className="text-xs text-roche/50">
              Personnalisé {product.pricePersonalized} €
            </p>
          </div>
          <Link
            href={`/contact?piece=${product.slug}`}
            className="rounded-full border border-roche/20 px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors duration-300 hover:border-terracotta hover:text-terracotta"
          >
            Précommander
          </Link>
        </div>
      </div>
    </div>
  );
}
