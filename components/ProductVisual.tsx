import { MaterialKey } from "@/lib/materials";
import { materialGradient } from "@/components/MaterialSwatch";
import Logo from "@/components/Logo";

const shapes: Record<string, string> = {
  "le-galet": "45% 55% 60% 40% / 50% 45% 55% 50%",
  "le-plateau": "50%",
  lecrin: "18% 18% 18% 18% / 40% 40% 18% 18%",
};

export default function ProductVisual({
  slug,
  material = "sable",
  className = "",
}: {
  slug: string;
  material?: MaterialKey;
  className?: string;
}) {
  const radius = shapes[slug] ?? "40%";
  const isPlateau = slug === "le-plateau";

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-ecru ${className}`}
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 z-10" />
      <div
        className="absolute inset-6 rounded-[2rem]"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.5), transparent 60%)",
        }}
      />
      <div
        className={`relative shadow-[0_30px_60px_-20px_rgba(30,30,28,0.35)] ${
          isPlateau ? "h-[62%] w-[78%]" : "h-[58%] w-[58%]"
        }`}
        style={{
          background: materialGradient(material),
          borderRadius: radius,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            borderRadius: radius,
            background:
              "linear-gradient(160deg, rgba(255,255,255,0.25), transparent 45%)",
          }}
        />
        <div className="absolute bottom-[14%] left-1/2 -translate-x-1/2 opacity-30">
          <Logo className="h-6 w-auto" tone="light" />
        </div>
      </div>
    </div>
  );
}
