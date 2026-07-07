/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import QRCode from "qrcode";
import { Employee, Branch, CardTemplate } from "../types";
import { Droplet, Phone, Heart, Calendar } from "lucide-react";

interface IDCardBackProps {
  employee: Employee;
  branch: Branch;
  theme: CardTemplate;
  qrFormat: "vcard" | "text";
}

export const IDCardBack: React.FC<IDCardBackProps> = ({
  employee,
  branch,
  theme,
  qrFormat
}) => {
  const { name, empId, designation, department, bloodGroup, phone, emergencyPhone, dob, doj } = employee;
  const [qrUrl, setQrUrl] = useState<string>("");

  // Clean date representation
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`; // DD/MM/YYYY
    }
    return dateStr;
  };

  // Generate QR code data based on format selection
  useEffect(() => {
    let qrData = "";

    if (qrFormat === "vcard") {
      // Standard vCard 3.0 format for easy smartphone scanning (saves contact directly)
      const formattedName = name.replace(/\s+/g, " ").trim();
      qrData = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${formattedName}`,
        `N:${formattedName};;;;`,
        `ORG:${branch.company}`,
        `TITLE:${designation}`,
        `TEL;TYPE=CELL:${phone}`,
        emergencyPhone ? `TEL;TYPE=EMERGENCY:${emergencyPhone}` : "",
        `NOTE:Emp ID: ${empId} | Blood Group: ${bloodGroup} | Dept: ${department} | Branch: ${branch.name}`,
        "END:VCARD"
      ]
        .filter(Boolean)
        .join("\n");
    } else {
      // Clean, human-readable structural text block
      qrData = [
        `--- LAKSHMI VACUUM EMPLOYEE DETAILS ---`,
        `Name: ${name}`,
        `Employee ID: ${empId}`,
        `Company: ${branch.company}`,
        `Branch: ${branch.name}`,
        `Designation: ${designation}`,
        `Department: ${department}`,
        `Blood Group: ${bloodGroup}`,
        `Mobile: ${phone}`,
        emergencyPhone ? `Emergency Contact: ${emergencyPhone}` : "",
        `DOB: ${formatDate(dob)}`,
        `DOJ: ${formatDate(doj)}`,
        `----------------------------------------`,
        `Verified secure ID card.`
      ]
        .filter(Boolean)
        .join("\n");
    }

    QRCode.toDataURL(
      qrData,
      {
        margin: 1,
        width: 180,
        color: {
          dark: "#0f172a", // Slate-900
          light: "#ffffff"
        }
      },
      (err, url) => {
        if (err) {
          console.error("QR Code generation error:", err);
          return;
        }
        setQrUrl(url);
      }
    );
  }, [employee, branch, qrFormat]);

  // Generate procedural mock barcode based on Employee ID
  const renderBarcode = () => {
    const seed = empId || "LVT-XXXX";
    const bars: boolean[] = [];
    // Simple deterministic hash to draw black/white vertical lines of random thickness
    for (let i = 0; i < seed.length; i++) {
      const code = seed.charCodeAt(i);
      bars.push((code & 1) === 1);
      bars.push((code & 2) === 2);
      bars.push((code & 4) === 4);
      bars.push(false);
    }
    // Pad out lines to be full length
    while (bars.length < 52) {
      bars.push(bars.length % 3 === 0);
    }

    return (
      <div className="flex flex-col items-center mt-auto">
        <div className="flex items-center h-7 justify-center bg-white px-2">
          {bars.slice(0, 52).map((isBlack, idx) => (
            <div
              key={idx}
              className={`h-full ${isBlack ? "bg-black" : "bg-white"}`}
              style={{ width: idx % 4 === 0 ? "2.5px" : "1px" }}
            />
          ))}
        </div>
        <span className="text-[8px] font-mono tracking-[0.25em] text-slate-500 uppercase mt-0.5">
          {seed}
        </span>
      </div>
    );
  };

  const isLvtCompany = employee.company === "Lakshmi Vacuum Technologies Pvt. Ltd." || employee.company === "Lakshmi Vacuum Technologies";

  return (
    <div
      id={`card-back-${employee.id}`}
      className="relative flex flex-col justify-between overflow-hidden bg-slate-50 text-slate-800 transition-all duration-300 shadow-2xl border border-slate-300/80"
      style={{
        width: "320px",
        height: "504px", // CR-80 sizing matching Front
        borderRadius: "16px",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Premium Inset Inner Border (Laser Cut Frame matching front) */}
      <div 
        className="absolute inset-[6px] rounded-[11px] pointer-events-none border border-double z-20"
        style={{ 
          borderColor: `${theme.accentColor}20`,
          borderWidth: "3px" 
        }}
      />

      {/* Decorative Radial Glass Glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-15 z-0 bg-radial-gradient"
        style={{
          background: `radial-gradient(circle at 50% 80%, ${theme.accentColor}15 0%, transparent 70%)`
        }}
      />

      {/* Top Banner indicating Safety & General info */}
      <div
        className="py-3 px-4 text-center text-white relative z-10 border-b border-white/10"
        style={{
          background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`
        }}
      >
        <span className="text-[9.5px] font-black tracking-widest uppercase drop-shadow-sm">
          SECURITY & REGULATORY CARD
        </span>
      </div>

      {/* Main Back Content Area */}
      <div className="relative flex-1 flex flex-col p-4 z-10 justify-between">
        
        {/* Core Quick-View Details Block */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 border-b border-slate-200 pb-2.5">
          {/* Blood Group - Highlighted and clean */}
          <div className="flex items-center gap-2 bg-white rounded-xl p-2 border border-slate-100 shadow-sm">
            <div className="w-7.5 h-7.5 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500 shrink-0 border border-rose-100/30">
              <Droplet className="w-4.5 h-4.5 fill-current" />
            </div>
            <div className="text-left">
              <div className="text-[7.5px] font-black text-slate-400 uppercase tracking-widest">Blood Group</div>
              <div className="text-[12px] font-black text-rose-600 font-mono leading-none mt-0.5">{bloodGroup || ""}</div>
            </div>
          </div>

          {/* Contact Number */}
          <div className="flex items-center gap-2 bg-white rounded-xl p-2 border border-slate-100 shadow-sm">
            <div className="w-7.5 h-7.5 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-600 shrink-0 border border-cyan-100/30">
              <Phone className="w-4 h-4" />
            </div>
            <div className="text-left truncate">
              <div className="text-[7.5px] font-black text-slate-400 uppercase tracking-widest">Phone</div>
              <div className="text-[10.5px] font-extrabold text-slate-800 font-mono leading-none mt-0.5 truncate">
                {phone || ""}
              </div>
            </div>
          </div>

          {/* Emergency Number */}
          <div className="flex items-center gap-2 bg-white rounded-xl p-2 border border-slate-100 shadow-sm">
            <div className="w-7.5 h-7.5 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500 shrink-0 border border-amber-100/30">
              <Heart className="w-4 h-4" />
            </div>
            <div className="text-left truncate">
              <div className="text-[7.5px] font-black text-slate-400 uppercase tracking-widest">Emergency</div>
              <div className="text-[10.5px] font-extrabold text-slate-800 font-mono leading-none mt-0.5 truncate">
                {emergencyPhone || ""}
              </div>
            </div>
          </div>

          {/* Key Dates (DOB / DOJ) */}
          <div className="flex items-center gap-2 bg-white rounded-xl p-2 border border-slate-100 shadow-sm">
            <div className="w-7.5 h-7.5 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-500 shrink-0 border border-indigo-100/30">
              <Calendar className="w-4 h-4" />
            </div>
            <div className="text-left select-text">
              <div className="text-[7.5px] font-black text-slate-400 uppercase tracking-widest">DOB / DOJ</div>
              <div className="text-[8px] font-bold text-slate-800 leading-tight mt-0.5">
                {dob && <div>DOB: <span className="font-mono text-[8px] font-medium">{formatDate(dob)}</span></div>}
                {doj && <div>DOJ: <span className="font-mono text-[8px] font-medium">{formatDate(doj)}</span></div>}
                {!dob && !doj && <span className="text-slate-400 text-[8px] font-medium">None</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Scan QR Code Area */}
        <div className="flex flex-col items-center my-1.5">
          <div className="relative p-2 bg-white rounded-xl shadow-lg border border-slate-150">
            {qrUrl ? (
              <img src={qrUrl} alt="Employee Details QR Code" className="w-24 h-24 select-none" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-24 h-24 bg-slate-100 animate-pulse rounded" />
            )}
            {/* Tiny center branding inside QR */}
            <div className="absolute inset-0 m-auto w-6.5 h-6.5 bg-white rounded-md flex items-center justify-center shadow-md border border-slate-100">
              <span 
                className="text-[6.5px] font-black tracking-tighter select-none"
                style={{ color: theme.accentColor }}
              >
                {isLvtCompany ? "LVT" : "LVHT"}
              </span>
            </div>
          </div>
          <span className="text-[8px] font-black text-slate-400 mt-2 uppercase tracking-[0.2em] flex items-center gap-1">
            Scan to Verify Employment
          </span>
        </div>

        {/* Corporate Signatory & Return Instructions */}
        <div className="flex items-center justify-between border-t border-slate-200/80 pt-2.5 pb-1 gap-2">
          {/* Card Terms & Conditions */}
          <div className="text-left flex-1 max-w-[170px]">
            <p className="text-[6.5px] text-slate-400 leading-normal text-justify">
              This badge remains the property of the company and must be produced upon request. If found, please return immediately to:
            </p>
            <p className="text-[6.5px] text-slate-500 font-semibold leading-normal mt-1 select-all line-clamp-2">
              {branch.address}
            </p>
          </div>

          {/* Signatory Area */}
          <div className="flex flex-col items-center text-center shrink-0">
            {/* Predefined Elegant Hand-drawn Mock Signature SVG */}
            <div className="h-8 w-20 flex items-center justify-center text-indigo-700/80 mb-0.5">
              <svg viewBox="0 0 100 40" className="w-full h-full select-none" fill="none">
                <path
                  d="M10 25 C 20 10, 25 35, 30 15 C 35 12, 45 35, 50 15 C 55 5, 60 20, 65 25 C 70 30, 80 5, 85 10 C 90 12, 95 30, 85 28"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="w-20 border-b border-slate-300" />
            <span className="text-[6.5px] font-black uppercase tracking-widest text-slate-400 mt-1">
              Authorized Sign
            </span>
          </div>
        </div>

        {/* Procedural Barcode */}
        {renderBarcode()}
      </div>

      {/* Footer Branch Contact Line */}
      <div className="bg-slate-100/90 py-1.5 px-4 text-center border-t border-slate-200 text-[7px] text-slate-500 font-mono flex items-center justify-center gap-1.5 uppercase font-bold tracking-wider">
        <span>Ph: {branch.phone || "090433 33522"}</span>
        <span>•</span>
        <span>www.lakshmivacuum.com</span>
      </div>
    </div>
  );
};
