import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  lightText?: boolean;
}

export default function Logo({
  className = "",
  size = 48,
  showText = false,
  lightText = false,
}: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 hover:rotate-3"
      >
        {/* BACKGROUND GLOW PATHS (MICROCHIP LEADS) */}
        
        {/* TOP LEADS */}
        <path
          d="M208 96V32M208 32C208 27.5817 211.582 24 216 24C220.418 24 224 27.5817 224 32C224 36.4183 220.418 40 216 40C211.582 40 208 36.4183 208 32Z"
          stroke="#38bdf8"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M248 96V48M248 48C248 43.5817 251.582 40 256 40C260.418 40 264 43.5817 264 48C264 52.4183 260.418 56 256 56C251.582 56 248 52.4183 248 48Z"
          stroke="#38bdf8"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* LEFT LEADS */}
        <path
          d="M96 208H32M32 208C32 203.582 28.4183 200 24 200C19.5817 200 16 203.582 16 208C16 212.418 19.5817 216 24 216C28.4183 216 32 212.418 32 208Z"
          stroke="#38bdf8"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M96 264H48M48 264C48 259.582 44.4183 256 40 256C35.5817 256 32 259.582 32 264C32 268.418 35.5817 272 40 272C44.4183 272 48 268.418 48 264Z"
          stroke="#38bdf8"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M96 320H32M32 320C32 315.582 28.4183 312 24 312C19.5817 312 16 315.582 16 320C16 324.418 19.5817 328 24 328C28.4183 328 32 324.418 32 320Z"
          stroke="#38bdf8"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* RIGHT LEADS */}
        <path
          d="M416 232H480M480 232C480 227.582 483.582 224 488 224C492.418 224 496 227.582 496 232C496 236.418 492.418 240 488 240C483.582 240 480 236.418 480 232Z"
          stroke="#0a2540"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M416 280H464M464 280C464 275.582 467.582 272 472 272C476.418 272 480 275.582 480 280C480 284.418 476.418 288 472 288C467.582 288 464 284.418 464 280Z"
          stroke="#0a2540"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* BOTTOM LEAD */}
        <path
          d="M344 416V480M480 232C480 227.582 483.582 224 488 224M344 480C344 475.582 340.418 472 336 472C331.582 472 328 475.582 328 480C328 484.418 331.582 488 336 488C340.418 488 344 484.418 344 480Z"
          stroke="#0a2540"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* MAIN BODY CLIP PATH GROUP */}
        <g clipPath="url(#bodyClip)">
          {/* rounded body */}
          <rect
            x="96"
            y="96"
            width="320"
            height="320"
            rx="72"
            fill="#0a2540" /* default navy for fallback */
          />
          {/* Top-Left Diagonal Sky Blue Panel */}
          <path
            d="M96 96H416L96 416V96Z"
            fill="#38bdf8"
          />
          {/* Bottom-Right Diagonal Navy Blue Panel */}
          <path
            d="M416 96V416H96L416 96Z"
            fill="#0a2540"
          />
          
          {/* Diagonal separator thin shadow line */}
          <path
            d="M96 416L416 96"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="4"
          />

          {/* CENTRAL SYMBOLIZED WHITE 'A' */}
          <path
            d="M256 180L160 340H210L256 255L302 340H352L256 180Z"
            fill="#ffffff"
          />
          {/* Modern Stylized Chevron / Open Lambda styling - inside cross bar cut */}
          <path
            d="M216 286H296L256 212L216 286Z"
            fill="#ffffff"
          />
          {/* Soft central mask to make it look matching the stylized chevron split */}
          <path
            d="M218 300H294L256 288L218 300Z"
            fill="#0a2540"
          />
        </g>

        {/* DEFINITIONS */}
        <defs>
          <clipPath id="bodyClip">
            <rect x="96" y="96" width="320" height="320" rx="72" />
          </clipPath>
        </defs>
      </svg>
      
      {showText && (
        <div className="flex flex-col select-none">
          <span
            className={`font-display text-lg md:text-xl font-bold tracking-wider leading-none ${
              lightText ? "text-white" : "text-brand-navy"
            }`}
          >
            AAIRI METRICS
          </span>
          <span
            className={`font-sans text-[10px] md:text-[11px] tracking-widest font-semibold uppercase leading-none mt-1 ${
              lightText ? "text-brand-sky" : "text-[#1864ab] font-bold"
            }`}
          >
            Consulting Limited
          </span>
        </div>
      )}
    </div>
  );
}
