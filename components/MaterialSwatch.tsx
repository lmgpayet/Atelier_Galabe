import { MaterialKey, materialByKey } from "@/lib/materials";

const gradients: Record<MaterialKey, string> = {
  roche: "linear-gradient(135deg, #3a3a37 0%, #1E1E1C 55%, #0d0d0c 100%)",
  sable: "linear-gradient(135deg, #ecdfc9 0%, #D8C3A5 55%, #bfa583 100%)",
  lagon: "linear-gradient(135deg, #8fd9cf 0%, #56C2B5 55%, #38948a 100%)",
  corail: "linear-gradient(135deg, #e0ab97 0%, #C9836B 55%, #a4614b 100%)",
  terracotta: "linear-gradient(135deg, #d68a63 0%, #B96A45 55%, #8f4e30 100%)",
};

export default function MaterialSwatch({
  material,
  size = "md",
}: {
  material: MaterialKey;
  size?: "sm" | "md" | "lg";
}) {
  const dims = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-16 w-16" : "h-11 w-11";
  const m = materialByKey(material);
  return (
    <span
      className={`inline-block rounded-full ring-1 ring-roche/10 ${dims}`}
      style={{ background: gradients[material] }}
      title={m.name}
      aria-label={m.name}
    />
  );
}

export function materialGradient(material: MaterialKey) {
  return gradients[material];
}
