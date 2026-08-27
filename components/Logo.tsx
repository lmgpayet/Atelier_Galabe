interface LogoProps {
  className?: string;
  tone?: "dark" | "light";
}

export default function Logo({ className = "h-16 w-auto", tone = "dark" }: LogoProps) {
  const stroke = tone === "dark" ? "#1E1E1C" : "#F4EFE6";

  return (
    <svg
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Atelier Galabé"
    >
      <path
        d="M15 230V95C15 50 50 15 100 15C150 15 185 50 185 95V230"
        stroke={stroke}
        strokeWidth="4"
      />
      <line x1="15" y1="230" x2="185" y2="230" stroke={stroke} strokeWidth="4" />
      <circle cx="100" cy="55" r="6" fill={stroke} />
      <path
        d="M128 92C120 80 110 74 98 74C78 74 63 92 63 118C63 144 78 162 98 162C110 162 119 157 125 149V128H108"
        stroke={stroke}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 150C68 156 82 158 92 152C86 158 78 168 66 170C56 172 46 168 40 160C46 160 51 156 56 150Z"
        fill={stroke}
      />
      <path
        d="M70 160C82 165 96 166 106 159C100 166 91 175 79 177C69 179 58 175 52 167C58 167 64 164 70 160Z"
        fill={stroke}
      />
      <path
        d="M86 166C98 170 111 170 121 163C114 170 105 178 94 180C84 181 74 178 68 170C74 170 80 169 86 166Z"
        fill={stroke}
      />
    </svg>
  );
}
