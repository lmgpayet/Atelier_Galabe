import { NextResponse } from "next/server";

export interface PrecommandePayload {
  nom: string;
  email: string;
  telephone?: string;
  piece?: string;
  matiere?: string;
  finition?: string;
  personnalisation?: string;
  message?: string;
}

export async function POST(request: Request) {
  const data = (await request.json()) as Partial<PrecommandePayload>;

  if (!data.nom || !data.email) {
    return NextResponse.json(
      { ok: false, error: "Nom et email sont requis." },
      { status: 400 }
    );
  }

  // Point d'extension: brancher ici l'envoi vers un CRM, un email
  // (Resend/SMTP) ou, plus tard, la création d'une commande Stripe/Shopify.
  console.log("Nouvelle demande de précommande Atelier Galabé :", data);

  return NextResponse.json({ ok: true });
}
