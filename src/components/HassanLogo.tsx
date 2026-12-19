import React from "react";

interface HassanLogoProps {
  layout?: "horizontal" | "stacked";
  tone?: "onDark" | "onGreen" | "onLight";
  className?: string;
}

export function HassanLogo({
  layout = "horizontal",
  tone = "onDark",
  className = "",
}: HassanLogoProps) {
  const primary = tone === "onLight" ? "#164329" : "#FFFFFF";
  const accent =
    tone === "onLight"
      ? "#6A9454"
      : tone === "onGreen"
      ? "#164329"
      : "#6A9454";

  if (layout === "horizontal") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 265 66"
        fill="none"
        className={className}
        role="img"
        aria-label="Hassan Fix and Build"
      >
        {/* HF Monogram + House Roof Emblem */}
        <g transform="translate(2, 2)">
          <path d="M4 12 L17 4 L17 52 L4 52 Z" fill={primary} />
          <rect x="17" y="24" width="12" height="8" fill={primary} />
          <rect x="29" y="6" width="12" height="22" fill={primary} />
          <path d="M44 6 L70 6 L64 17 L44 17 Z" fill={accent} />
          <path d="M44 21 L63 21 L58 31 L44 31 Z" fill={primary} />
          <rect x="44" y="34" width="10" height="18" fill={primary} />
          <path d="M16 36 L35 22 L54 36 L49 38 L35 27.5 L21 38 Z" fill={accent} />
          <rect x="30" y="35" width="4" height="4" fill={primary} />
          <rect x="35.5" y="35" width="4" height="4" fill={primary} />
          <rect x="30" y="40.5" width="4" height="4" fill={primary} />
          <rect x="35.5" y="40.5" width="4" height="4" fill={primary} />
          <path d="M0 57 Q36 46 74 58 Q36 51 0 57 Z" fill={primary} />
        </g>

        {/* Wordmark */}
        <text
          x="88"
          y="36"
          fill={primary}
          fontFamily="var(--font-space-grotesk), 'Space Grotesk', sans-serif"
          fontSize="27"
          fontWeight="800"
          letterSpacing="2.5"
        >
          HASSAN
        </text>
        <text
          x="89"
          y="54"
          fill={accent}
          fontFamily="var(--font-space-grotesk), 'Space Grotesk', sans-serif"
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="2.2"
        >
          FIX AND BUILD
        </text>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 168"
      fill="none"
      className={className}
      role="img"
      aria-label="Hassan Fix and Build"
    >
      {/* Centered HF Monogram + House Emblem */}
      <g transform="translate(88, 6) scale(1.9)">
        <path d="M4 12 L17 4 L17 52 L4 52 Z" fill={primary} />
        <rect x="17" y="24" width="12" height="8" fill={primary} />
        <rect x="29" y="6" width="12" height="22" fill={primary} />
        <path d="M44 6 L70 6 L64 17 L44 17 Z" fill={accent} />
        <path d="M44 21 L63 21 L58 31 L44 31 Z" fill={primary} />
        <rect x="44" y="34" width="10" height="18" fill={primary} />
        <path d="M16 36 L35 22 L54 36 L49 38 L35 27.5 L21 38 Z" fill={accent} />
        <rect x="30" y="35" width="4" height="4" fill={primary} />
        <rect x="35.5" y="35" width="4" height="4" fill={primary} />
        <rect x="30" y="40.5" width="4" height="4" fill={primary} />
        <rect x="35.5" y="40.5" width="4" height="4" fill={primary} />
        <path d="M0 57 Q36 46 74 58 Q36 51 0 57 Z" fill={primary} />
      </g>

      {/* Wordmark */}
      <text
        x="160"
        y="140"
        textAnchor="middle"
        fill={primary}
        fontFamily="var(--font-space-grotesk), 'Space Grotesk', sans-serif"
        fontSize="30"
        fontWeight="800"
        letterSpacing="3"
      >
        HASSAN
      </text>
      <text
        x="160"
        y="160"
        textAnchor="middle"
        fill={accent}
        fontFamily="var(--font-space-grotesk), 'Space Grotesk', sans-serif"
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="2.4"
      >
        FIX AND BUILD
      </text>
    </svg>
  );
}
