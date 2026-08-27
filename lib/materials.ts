export type MaterialKey = "roche" | "sable" | "lagon" | "corail" | "terracotta";

export interface Material {
  key: MaterialKey;
  name: string;
  hex: string;
  description: string;
}

export const materials: Material[] = [
  {
    key: "roche",
    name: "Roche",
    hex: "#1E1E1C",
    description:
      "La force tranquille du basalte volcanique, sombre et minéral, comme les remparts de l'île.",
  },
  {
    key: "sable",
    name: "Sable",
    hex: "#D8C3A5",
    description:
      "La chaleur douce des plages du littoral, une teinte chaude et enveloppante.",
  },
  {
    key: "lagon",
    name: "Lagon",
    hex: "#56C2B5",
    description:
      "Le calme des eaux turquoise abritées par la barrière de corail.",
  },
  {
    key: "corail",
    name: "Corail",
    hex: "#C9836B",
    description:
      "La délicatesse rosée des fonds marins, entre rêve et matière brute.",
  },
  {
    key: "terracotta",
    name: "Terracotta",
    hex: "#B96A45",
    description:
      "La terre cuite par le soleil, une couleur profonde et intemporelle.",
  },
];

export const materialByKey = (key: MaterialKey) =>
  materials.find((m) => m.key === key)!;
