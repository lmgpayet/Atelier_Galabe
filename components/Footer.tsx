import Link from "next/link";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="bg-roche text-ecru">
      <div className="container-galabe grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo className="h-12 w-auto" tone="light" />
          <p className="mt-5 max-w-sm font-serif text-xl leading-relaxed text-ecru/90">
            Objets inspirés de la matière, façonnés à La Réunion.
          </p>
          <p className="mt-6 font-script text-2xl text-corail">Made by Lau</p>
        </div>

        <div>
          <p className="kicker text-ecru/50">Navigation</p>
          <ul className="mt-4 space-y-3 text-sm text-ecru/80">
            <li><Link href="/collection" className="hover:text-corail">Collection</Link></li>
            <li><Link href="/personnalisation" className="hover:text-corail">Personnalisation</Link></li>
            <li><Link href="/a-propos" className="hover:text-corail">À propos</Link></li>
            <li><Link href="/contact" className="hover:text-corail">Contact / Précommande</Link></li>
          </ul>
        </div>

        <div>
          <p className="kicker text-ecru/50">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-ecru/80">
            <li>La Réunion, France</li>
            <li>
              <a href="mailto:contact@ateliergalabe.re" className="hover:text-corail">
                contact@ateliergalabe.re
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/262600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-corail"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-corail"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ecru/10 py-6">
        <p className="container-galabe text-center text-xs uppercase tracking-[0.2em] text-ecru/40">
          © {new Date().getFullYear()} Atelier Galabé — Fait main à La Réunion
        </p>
      </div>
    </footer>
  );
}
