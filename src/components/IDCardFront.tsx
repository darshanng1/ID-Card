/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Employee, Branch, CardTemplate } from "../types";
import { CompanyLogo } from "./CompanyLogo";
import { User } from "lucide-react";

interface IDCardFrontProps {
  employee: Employee;
  branch: Branch;
  theme: CardTemplate;
  customLogoUrl?: string;
  isPrinting?: boolean;
}

export const IDCardFront: React.FC<IDCardFrontProps> = ({
  employee,
  branch,
  theme,
  customLogoUrl,
  isPrinting = false
}) => {
  const { name, empId, designation, department, photoUrl, photoZoom, photoX, photoY } = employee;

  return (
    <div
      id={`card-front-${employee.id}`}
      className="relative flex flex-col justify-between overflow-hidden bg-white text-slate-800 transition-all duration-300 shadow-2xl border border-slate-300/80"
      style={{
        width: "320px",
        height: "504px", // Matches CR-80 ratio (1:1.58) perfectly
        borderRadius: "16px",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Premium Inset Inner Border (Laser Cut Frame) */}
      <div 
        className="absolute inset-[6px] rounded-[11px] pointer-events-none border border-double z-20"
        style={{ 
          borderColor: `${theme.accentColor}25`,
          borderWidth: "3px" 
        }}
      />

      {/* Decorative Radial Glass Glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 z-0 bg-radial-gradient"
        style={{
          background: `radial-gradient(circle at 50% 20%, ${theme.accentColor}20 0%, transparent 65%)`
        }}
      />

      {/* 1. Header Area with Company Logo & Name */}
      <div className="relative z-10 px-4 pt-3 pb-2 bg-gradient-to-b from-slate-50/90 to-white border-b border-slate-100 flex flex-col items-center justify-center">
        {/* Physical slot punch simulation */}
        <div className="w-11 h-2 rounded-full bg-slate-900/10 border-t border-slate-900/20 shadow-inner mb-2 flex items-center justify-center">
          <div className="w-9 h-0.5 rounded-full bg-white/40" />
        </div>
        
        <CompanyLogo company={employee.company} customLogoUrl={customLogoUrl} variant="color" className="h-10 w-full" />
        
        <div 
          className="mt-1.5 px-2.5 py-0.5 rounded-full text-[7.5px] font-black tracking-widest uppercase text-white shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`
          }}
        >
          SECURITY ACCESS IDENTIFICATION
        </div>
      </div>

      {/* 2. Main Content Body with Background Patterns */}
      <div className="relative flex-1 flex flex-col items-center justify-start px-4 pt-4 pb-2 z-10">
        
        {/* Elegant Geometric Security Mesh Background */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04] overflow-hidden select-none">
          <svg width="100%" height="100%" viewBox="0 0 320 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="guilloche-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M0 12 L24 12 M12 0 L12 24" stroke={theme.accentColor} strokeWidth="0.5" />
                <circle cx="12" cy="12" r="8" stroke={theme.accentColor} strokeWidth="0.5" fill="none" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#guilloche-grid)" />
            {/* Concentric high security layout rings */}
            <circle cx="160" cy="100" r="75" stroke={theme.accentColor} strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="160" cy="100" r="95" stroke={theme.accentColor} strokeWidth="0.5" />
            <circle cx="160" cy="100" r="115" stroke={theme.accentColor} strokeWidth="0.5" strokeDasharray="8 4" />
          </svg>
        </div>

        {/* Smart Card Gold Microchip Indicator */}
        <div className="absolute left-[18px] top-[18px] w-7.5 h-6 rounded bg-gradient-to-br from-amber-200 via-amber-400 to-amber-500 p-0.5 shadow-sm border border-amber-600/25 flex flex-col justify-between overflow-hidden opacity-85 z-20">
          <div className="flex justify-between h-[30%]">
            <div className="w-[30%] h-full border-r border-b border-amber-700/20" />
            <div className="w-[40%] h-full border-b border-amber-700/20" />
            <div className="w-[30%] h-full border-l border-b border-amber-700/20" />
          </div>
          <div className="flex justify-between h-[40%]">
            <div className="w-[35%] h-full border-r border-b border-amber-700/20" />
            <div className="w-[30%] h-full border-b border-amber-700/20 bg-amber-400/20" />
            <div className="w-[35%] h-full border-l border-b border-amber-700/20" />
          </div>
          <div className="flex justify-between h-[30%]">
            <div className="w-[30%] h-full border-r border-amber-700/20" />
            <div className="w-[40%] h-full" />
            <div className="w-[30%] h-full border-l border-amber-700/20" />
          </div>
        </div>

        {/* Security Hologram Ribbon Seal */}
        <div 
          className="absolute right-[18px] top-[16px] w-7.5 h-7.5 rounded-full opacity-80 flex items-center justify-center border border-white/60 shadow-sm overflow-hidden z-20"
          style={{
            background: "linear-gradient(135deg, #cbd5e1 0%, #818cf8 25%, #f472b6 50%, #34d399 75%, #60a5fa 100%)",
            boxShadow: "inset 0 0 4px rgba(255,255,255,0.8)"
          }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_45%,rgba(255,255,255,0.7)_50%,transparent_55%)] animate-pulse bg-[length:200%_200%]" />
          <span className="text-[5.5px] font-black font-mono text-indigo-950 leading-none select-none uppercase scale-90">
            SECURE
          </span>
        </div>

        {/* Employee Photo Container with Premium Frame Styling */}
        <div className="relative mt-2">
          <div
            className="w-[110px] h-[135px] rounded-xl overflow-hidden bg-slate-50 border-[3px] shadow-lg transition-all duration-300 relative"
            style={{ 
              borderColor: "#ffffff",
              outline: `1.5px solid ${theme.accentColor}35`,
              boxShadow: "0 8px 16px -4px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)"
            }}
          >
            {photoUrl ? (
              <div className="w-full h-full relative overflow-hidden">
                <img
                  src={photoUrl}
                  alt={name}
                  className="absolute max-w-none transition-transform duration-200"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${photoZoom}) translate(${photoX}px, ${photoY}px)`,
                    transformOrigin: "center center"
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 bg-slate-50 relative">
                <User className="w-14 h-14 stroke-[1.25]" />
                <span className="text-[8px] font-mono text-slate-400 mt-1 uppercase tracking-wider">
                  No Photo
                </span>
                <div className="absolute inset-x-2 bottom-1.5 py-0.5 bg-slate-200/50 rounded text-center">
                  <span className="text-[7px] text-slate-500 font-medium">Click Upload</span>
                </div>
              </div>
            )}
          </div>

          {/* Micro Department Ribbon Badge */}
          <div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full shadow text-[7.5px] font-black text-white uppercase tracking-widest whitespace-nowrap border border-white/20"
            style={{ 
              background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`
            }}
          >
            {department || "GENERAL"}
          </div>
        </div>

        {/* Employee Text Details */}
        <div className="w-full text-center mt-5 flex-1 flex flex-col justify-between">
          {/* Name & ID Area */}
          <div className="space-y-0.5">
            <h3 className="font-sans font-black text-[17px] text-slate-900 uppercase tracking-tight line-clamp-1 leading-tight">
              {name || "EMPLOYEE NAME"}
            </h3>
            <div className="inline-flex items-center gap-1 bg-slate-100/80 px-2 py-0.5 rounded border border-slate-200/50 mt-1">
              <span className="text-[7.5px] font-black text-slate-400 uppercase tracking-wider">
                ID NO:
              </span>
              <span className="font-mono text-[8.5px] font-black text-slate-700 tracking-wider">
                {empId || "TEMP-XXXX"}
              </span>
            </div>
          </div>

          {/* Designation Divider Area */}
          <div className="my-1 py-1.5 border-y border-dashed border-slate-200/80">
            <span className="text-[7.5px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">
              OFFICIAL DESIGNATION
            </span>
            <p 
              className="font-sans font-black text-[13px] leading-tight line-clamp-1 uppercase tracking-wide"
              style={{ color: theme.accentColor }}
            >
              {designation || "SYSTEM ENGINEER"}
            </p>
          </div>

          {/* Authentic-looking cardholder signature region */}
          <div className="flex flex-col items-center mt-auto pb-0.5">
            <div className="w-28 h-7.5 border-b border-slate-300/65 flex items-center justify-center overflow-hidden relative">
              {employee.signatureUrl ? (
                <img
                  src={employee.signatureUrl}
                  alt="Signature"
                  className="max-h-full max-w-full object-contain filter brightness-90 contrast-125"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="font-sans text-[7px] text-slate-400 italic font-medium select-none">
                  Cardholder Signature
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Accent Band (Double Layer Ribbon with metallic split) */}
      <div
        className="relative py-2 px-4 text-center text-white font-sans flex flex-col justify-center overflow-hidden border-t border-white/10"
        style={{
          background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`
        }}
      >
        {/* Metallic glass reflection sheen */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-pulse" />

        <span className="text-[10px] font-black tracking-widest uppercase leading-none truncate drop-shadow-sm">
          {branch.name.replace(/\(.*?\)/g, "").trim()}
        </span>
        <span className="text-[7px] font-extrabold text-slate-300 tracking-wider uppercase mt-1">
          {branch.company}
        </span>
      </div>
    </div>
  );
};
