import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Pacifico } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const script = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Galabé — Objets minéraux faits main à La Réunion",
  description:
    "Atelier Galabé crée des objets décoratifs minéraux faits main à La Réunion, inspirés de la roche, du sable, du lagon, du corail et de la terracotta. Précommandez une pièce unique, personnalisable.",
  metadataBase: new URL("https://ateliergalabe.re"),
  openGraph: {
    title: "Atelier Galabé — Objets inspirés de la matière, façonnés à La Réunion",
    description:
      "Pièces minérales faites main, personnalisables. Précommande ouverte.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
