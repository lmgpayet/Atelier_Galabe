"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { products } from "@/lib/products";
import { materials } from "@/lib/materials";
import { finitions } from "@/lib/products";

type Status = "idle" | "loading" | "success" | "error";

export default function PrecommandeForm() {
  const searchParams = useSearchParams();
  const initialPiece = searchParams.get("piece") ?? "";
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/precommande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Une erreur est survenue.");

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Une erreur est survenue."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-terracotta/30 bg-terracotta/5 p-10 text-center">
        <p className="font-serif text-2xl">Merci !</p>
        <p className="mt-3 text-roche/70">
          Merci, votre demande a bien été envoyée. Je vous recontacte
          rapidement pour confirmer la création.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Nom & prénom" htmlFor="nom" required>
          <input
            id="nom"
            name="nom"
            type="text"
            required
            className="form-input"
            placeholder="Votre nom"
          />
        </Field>
        <Field label="Email" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="form-input"
            placeholder="vous@email.com"
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Téléphone (WhatsApp de préférence)" htmlFor="telephone">
          <input
            id="telephone"
            name="telephone"
            type="tel"
            className="form-input"
            placeholder="+262 6 92 00 00 00"
          />
        </Field>
        <Field label="Pièce souhaitée" htmlFor="piece">
          <select
            id="piece"
            name="piece"
            defaultValue={initialPiece}
            className="form-input"
          >
            <option value="">À définir ensemble</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Couleur / matière" htmlFor="matiere">
          <select id="matiere" name="matiere" defaultValue="" className="form-input">
            <option value="">Au choix</option>
            {materials.map((m) => (
              <option key={m.key} value={m.key}>
                {m.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Finition" htmlFor="finition">
          <select id="finition" name="finition" defaultValue="" className="form-input">
            <option value="">Au choix</option>
            {finitions.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Personnalisation (prénom, date, petit mot...)"
        htmlFor="personnalisation"
      >
        <input
          id="personnalisation"
          name="personnalisation"
          type="text"
          className="form-input"
          placeholder="Ex : Léa — 12.04.2024"
        />
      </Field>

      <Field label="Votre message" htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={4}
          className="form-input resize-none"
          placeholder="Parlez-moi de votre projet, de vos envies..."
        />
      </Field>

      {status === "error" && (
        <p className="text-sm text-terracotta">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-roche px-8 py-4 text-sm uppercase tracking-[0.2em] text-ecru transition-transform duration-300 ease-soft hover:scale-[1.02] hover:bg-terracotta disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Envoi en cours..." : "Envoyer ma demande"}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-xs uppercase tracking-[0.15em] text-roche/60">
        {label}
        {required && <span className="text-terracotta"> *</span>}
      </label>
      {children}
    </div>
  );
}
