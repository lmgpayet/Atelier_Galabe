# Atelier Galabé

Site vitrine e-commerce pour Atelier Galabé, marque d'objets décoratifs minéraux faits main à La Réunion.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/)
- Polices Google via `next/font` : Cormorant Garamond (titres), Inter (texte), Pacifico (signature manuscrite)

## Pages

- `/` — Accueil (hero, inspirations, produits phares, personnalisation, fait main, CTA)
- `/collection` — Toute la collection
- `/personnalisation` — Options et étapes de personnalisation
- `/a-propos` — Histoire de l'atelier
- `/contact` — Formulaire de précommande + WhatsApp

## Démarrer en local

```bash
npm install
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).

## Formulaire de précommande

Le formulaire envoie les données à la route API `app/api/precommande/route.ts`.
Aucun paiement n'est demandé : la route journalise la demande et répond avec
un statut de succès. C'est le point d'extension à connecter plus tard à :

- un envoi d'email (Resend, SMTP...) ou un CRM,
- Stripe Checkout pour le paiement en ligne,
- ou une synchronisation Shopify (création de brouillon de commande).

## WhatsApp

Le numéro WhatsApp utilisé par le bouton flottant et la page Contact se
trouve dans `components/WhatsAppButton.tsx` et `app/contact/page.tsx`
(constante `WHATSAPP_NUMBER` / liens `wa.me`). Remplacez-le par le vrai
numéro de l'atelier avant la mise en production.

## Déploiement sur Vercel

1. Poussez ce dépôt sur GitHub.
2. Importez le projet sur [vercel.com/new](https://vercel.com/new).
3. Vercel détecte automatiquement Next.js — aucune configuration
   supplémentaire n'est nécessaire.
4. Déployez.
