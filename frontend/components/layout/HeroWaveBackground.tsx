import React from "react";

const LINE_COUNT = 120;

export default function HeroWaveBackground({
  animated = false,
}: {
  animated?: boolean;
}) {
  const contourLines = Array.from({ length: LINE_COUNT }, (_, i) => {
    const t = i / (LINE_COUNT - 1);
    const offset = t * 330;

    const d = [
      `M ${-100 + offset * 0.35} ${480 + offset * 0.45}`,
      `C ${160 + offset * 0.15} ${500 + offset * 0.45},`,
      `${320 + offset * 0.95} ${470 - offset * 0.1},`,
      `${430 + offset * 0.85} ${330 - offset * 0.65}`,
      `C ${520 + offset * 0.65} ${200 - offset * 0.65},`,
      `${535 + offset * 0.75} ${105 - offset * 0.35},`,
      `${700 + offset * 0.9} ${125 - offset * 0.3}`,
      `C ${850 + offset * 0.65} ${150 - offset * 0.2},`,
      `${900 + offset * 0.6} ${95 - offset * 0.3},`,
      `${1100 + offset * 0.65} ${-30 - offset * 0.25}`,
    ].join(" ");

    return {
      d,
      opacity: 0.32 + t * 0.55,
      width: 0.8 + t * 0.45,
    };
  });

  const waveRidge =
    "M -100 480 C 170 500, 310 475, 425 330 C 520 205, 550 125, 700 125 C 850 145, 900 105, 1100 -30";

  const waveBody = `${waveRidge} L 1100 650 L -100 650 Z`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ background: "#0755D8" }}
    >
      {/* 1. Darker cyan and electric-blue atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse 80% 65% at 80% 0%,
              #08BFC8 0%,
              #079DBD 35%,
              transparent 75%
            ),
            radial-gradient(
              ellipse 75% 70% at 0% 12%,
              #079FBF 0%,
              #087FCB 42%,
              transparent 80%
            ),
            linear-gradient(
              135deg,
              #0868D8 0%,
              #0648C8 45%,
              #0016A8 100%
            )
          `,
        }}
      />

      {/* 2. Deep-blue valley and lower-right shadow */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse 58% 64% at 82% 91%,
              #0007A8 0%,
              #0026C8 48%,
              transparent 82%
            ),
            radial-gradient(
              ellipse 50% 48% at 17% 48%,
              #0029B8 0%,
              rgba(0, 51, 190, 0.8) 48%,
              transparent 100%
            )
          `,
        }}
      />

      {animated && (
        <>
          <div className="home-hero-aurora home-hero-aurora--one" />
          <div className="home-hero-aurora home-hero-aurora--two" />
          <div className="home-hero-light-sweep" />
        </>
      )}

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Shaded wave volume */}
          <linearGradient
            id="skil-wave-volume"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#00C8DA" stopOpacity="0.02" />
            <stop offset="45%" stopColor="#087DF4" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000DAD" stopOpacity="0.92" />
          </linearGradient>

          {/* Fine contour-line colors */}
          <linearGradient
            id="skil-contour-gradient"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor="#00C6DC" stopOpacity="0.12" />
            <stop offset="35%" stopColor="#00C4DC" stopOpacity="0.72" />
            <stop offset="70%" stopColor="#A5F1F8" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#E4FCFF" stopOpacity="0.82" />
          </linearGradient>

          {/* Controlled cyan-white crest highlight */}
          <linearGradient
            id="skil-crest-gradient"
            x1="0"
            y1="1"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor="#00AFCB" />
            <stop offset="50%" stopColor="#83EAF2" />
            <stop offset="78%" stopColor="#D9FAFF" />
            <stop offset="100%" stopColor="#35D5E8" />
          </linearGradient>

          {/* Soft crest glow */}
          <filter
            id="skil-crest-glow"
            x="-30%"
            y="-80%"
            width="160%"
            height="260%"
          >
            <feGaussianBlur stdDeviation="12" />
          </filter>

          <filter
            id="skil-soft-glow"
            x="-20%"
            y="-50%"
            width="140%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* 3. Shaded volume underneath the wave */}
        <path
          d={waveBody}
          fill="url(#skil-wave-volume)"
        />

        {/* 4. Reduced cyan atmospheric crest glow */}
        <path
          d={waveRidge}
          stroke="#12D5E8"
          strokeWidth="32"
          opacity="0.55"
          filter="url(#skil-crest-glow)"
          strokeLinecap="round"
        />

        <path
          d={waveRidge}
          stroke="#8BEAF4"
          strokeWidth="12"
          opacity="0.75"
          filter="url(#skil-soft-glow)"
          strokeLinecap="round"
        />

        {/* 5. Fine parallel topographic contour lines */}
        <g>
          {contourLines.map((line, index) => (
            <path
              key={`contour-${index}`}
              d={line.d}
              stroke="url(#skil-contour-gradient)"
              strokeWidth={line.width}
              opacity={line.opacity}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* 6. Crisp cyan-white wave crest */}
        <path
          d={waveRidge}
          stroke="url(#skil-crest-gradient)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* 7. Fine luminous accent */}
        <path
          d={waveRidge}
          stroke="#FFFFFF"
          strokeWidth="0.8"
          opacity="0.9"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}