/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CompanyType } from "../types";

interface CompanyLogoProps {
  company: CompanyType;
  customLogoUrl?: string;
  className?: string;
  variant?: "light" | "dark" | "color";
  forceTextBrand?: boolean; // Kept for interface compatibility but integrated elegantly
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  company,
  customLogoUrl,
  className = "h-14 w-full",
  variant = "color",
  forceTextBrand = true
}) => {
  const isLVT = company === "Lakshmi Vacuum Technologies" || company === "Lakshmi Vacuum Technologies Pvt. Ltd.";

  // High-fidelity corporate SVG vector inline rendering
  const renderProceduralLogo = () => {
    const iconId = isLVT ? "procLvtGrad" : "procLvhtGrad";
    return (
      <svg
        viewBox="0 0 400 110"
        className="h-full w-auto max-h-16 object-contain transition-all duration-300 scale-105 select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Modern Gradient for Vacuum Technology (Deep space blue to electric cyan) */}
          <linearGradient id={`${iconId}-tech`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={variant === "light" ? "#38bdf8" : "#0f172a"} />
            <stop offset="60%" stopColor={variant === "light" ? "#60a5fa" : "#1e40af"} />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>

          {/* Furnace Thermal Heat Glow Gradient (Glowing Orange to Radiant Amber) */}
          <linearGradient id={`${iconId}-furnace`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>

        {/* Left Side: Ultra-Modern Geometric Icon representing Vacuum Chamber + Thermal Core */}
        <g transform="translate(12, 5)">
          {/* High-Vacuum Outer Protective Shell */}
          <circle cx="50" cy="50" r="44" fill="none" stroke={variant === "light" ? "rgba(255,255,255,0.2)" : "#e2e8f0"} strokeWidth="1.5" />
          <circle cx="50" cy="50" r="40" fill={variant === "light" ? "rgba(255,255,255,0.05)" : "#f8fafc"} stroke={variant === "light" ? "#38bdf8" : "#1e3a8a"} strokeWidth="3" />

          {/* Segmented Rings */}
          <circle cx="50" cy="50" r="32" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="8 5 4 5" />

          {/* Thermal Core Glow Waves */}
          <path d="M 32 50 Q 50 24 68 50" fill="none" stroke={`url(#${iconId}-furnace)`} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 26 50 Q 50 14 74 50" fill="none" stroke={`url(#${iconId}-furnace)`} strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <path d="M 38 50 Q 50 34 62 50" fill="none" stroke={`url(#${iconId}-furnace)`} strokeWidth="4" strokeLinecap="round" />

          {/* Flow Lines */}
          <path d="M 50 26 L 50 74 M 26 50 L 74 50" stroke={variant === "light" ? "#ffffff" : "#0f172a"} strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="3 3" />

          {/* Center core */}
          <circle cx="50" cy="50" r="11" fill={variant === "light" ? "#0f172a" : "#0f172a"} stroke="#ffffff" strokeWidth="2" />
          <circle cx="50" cy="50" r="5" fill="#f97316" />
          
          <ellipse cx="50" cy="50" rx="20" ry="8" fill="none" stroke="#3b82f6" strokeWidth="1" transform="rotate(-30, 50, 50)" strokeDasharray="4 4" />
        </g>

        {/* Right Side: Majestic Modern Corporate Typography */}
        <g transform="translate(125, 22)">
          {/* LAKSHMI */}
          <text x="0" y="28" fontFamily="'Inter', 'Space Grotesk', 'Montserrat', sans-serif" fontWeight="900" fontSize="36" fill={variant === "light" ? "#ffffff" : "#0f172a"} letterSpacing="4">LAKSHMI</text>
          
          <g transform="translate(1, 48)">
            {/* Dynamic subtitles according to company type */}
            {isLVT ? (
              <>
                <text x="0" y="10" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="12.5" fill={variant === "light" ? "#38bdf8" : "#1e40af"} letterSpacing="2.2">
                  VACUUM TECHNOLOGIES
                </text>
                <text x="0" y="24" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="9.5" fill={variant === "light" ? "#cbd5e1" : "#64748b"} letterSpacing="1.1">
                  PVT. LTD.
                </text>
              </>
            ) : (
              <>
                <text x="0" y="10" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="12.5" fill={variant === "light" ? "#38bdf8" : "#1e40af"} letterSpacing="2.2">
                  VACUUM HEAT TREATERS
                </text>
                <text x="0" y="24" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="9.5" fill={variant === "light" ? "#cbd5e1" : "#64748b"} letterSpacing="1.1">
                  PVT. LTD.
                </text>
              </>
            )}
          </g>

          {/* Accent Line */}
          <line x1="0" y1="84" x2="250" y2="84" stroke={`url(#${iconId}-tech)`} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="253" cy="84" r="1.5" fill="#ea580c" />
        </g>
      </svg>
    );
  };

  return (
    <div className={`flex items-center justify-center overflow-hidden ${className}`}>
      {customLogoUrl ? (
        <div className="flex items-center justify-center gap-3 w-full h-full">
          <img
            src={customLogoUrl}
            alt="Custom Logo"
            className="h-full max-h-16 w-auto object-contain transition-all duration-300 scale-105"
            style={{ filter: variant === "light" ? "brightness(0) invert(1)" : "none" }}
            referrerPolicy="no-referrer"
          />
        </div>
      ) : (
        renderProceduralLogo()
      )}
    </div>
  );
};
