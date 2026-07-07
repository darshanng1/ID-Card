/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Branch, Employee, CardTemplate } from "./types";

export const BRANCHES: Branch[] = [
  // Lakshmi Vacuum Technologies Pvt. Ltd.
  {
    id: "lvt-mfg",
    company: "Lakshmi Vacuum Technologies Pvt. Ltd.",
    name: "Manufacturing Plant (Nelamangala)",
    address: "No. 478 Sompura Industrial Area, 2nd Stage, Thymagondlu, Nelamangala Taluk, Bangalore Rural - 562111, India",
    phone: "080-28393939"
  },
  {
    id: "lvt-corp",
    company: "Lakshmi Vacuum Technologies Pvt. Ltd.",
    name: "Corporate Office (Peenya)",
    address: "#3, B-05, Ground Floor, MS Industrial Complex, 14th Cross, Peenya Industrial Area, Bangalore - 560058, Karnataka, India",
    phone: "080-28393939"
  },
  // Lakshmi Vacuum Heat Treaters Pvt. Ltd.
  {
    id: "lvht-peenya",
    company: "Lakshmi Vacuum Heat Treaters Pvt. Ltd.",
    name: "Peenya Branch",
    address: "No. 27 & 28, 5th Main, III, Peenya, Bengaluru, Karnataka 560058",
    phone: "080-28397123"
  },
  {
    id: "lvht-hosur",
    company: "Lakshmi Vacuum Heat Treaters Pvt. Ltd.",
    name: "Hosur Plant",
    address: "No.1/406-17, SLV Nagar, Zuzuvadi, Sidco 3rd Phase, Hosur, Tamil Nadu - 635126",
    phone: "04344-245123"
  },
  {
    id: "lvht-manesar",
    company: "Lakshmi Vacuum Heat Treaters Pvt. Ltd.",
    name: "Gurugram Manesar Plant",
    address: "Plot No. 412 D, Sector 7, Imt Manesar, Gurugram, Haryana 122052",
    phone: "0124-4217123"
  },
  {
    id: "lvht-coimbatore",
    company: "Lakshmi Vacuum Heat Treaters Pvt. Ltd.",
    name: "Coimbatore Branch",
    address: "Kondayampalayam Rd, Varathaiyangar Palayam, Sarcarsamakulam, Tamil Nadu 641107",
    phone: "090433 33522"
  },
  {
    id: "lvht-vasai",
    company: "Lakshmi Vacuum Heat Treaters Pvt. Ltd.",
    name: "Vasai East Branch",
    address: "CV47+G24, Sativali Rd, Waliv Phata, Golani Naka, Vasai East, Vasai-Virar, Maharashtra 401208",
    phone: "0250-2458922"
  },
  {
    id: "lvht-noida",
    company: "Lakshmi Vacuum Heat Treaters Pvt. Ltd.",
    name: "Noida Branch (Delhi NCR)",
    address: "Plot No. B-45, Sector 63, Phase-2, Noida, Gautam Buddha Nagar, Uttar Pradesh - 201305",
    phone: "0120-4351212"
  }
];

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

export const DEPARTMENTS = [
  "Operations",
  "Heat Treatment",
  "Vacuum Metallurgy",
  "Quality Assurance",
  "Research & Development",
  "Engineering & Maintenance",
  "Human Resources",
  "Sales & Marketing",
  "Finance & Accounts",
  "Logistics & Stores"
];

export const CARD_THEMES: Record<string, CardTemplate> = {
  steel: {
    id: "steel",
    name: "Industrial Steel (Navy & Blue)",
    primaryColor: "#0f172a", // slate-900
    secondaryColor: "#1e293b", // slate-800
    accentColor: "#2563eb", // blue-600
    bgGradient: "from-slate-900 via-slate-800 to-indigo-950"
  },
  thermal: {
    id: "thermal",
    name: "Thermal Furnace (Dark Charcoal & Heat Orange)",
    primaryColor: "#171717", // neutral-900
    secondaryColor: "#262626", // neutral-800
    accentColor: "#ea580c", // orange-600
    bgGradient: "from-neutral-900 via-neutral-800 to-amber-950"
  },
  ocean: {
    id: "ocean",
    name: "Tech Blue (Deep Teal & Cyan)",
    primaryColor: "#032b30", // very dark blue-green
    secondaryColor: "#073b4c", // deep cyan
    accentColor: "#06b6d4", // cyan-500
    bgGradient: "from-teal-950 via-slate-900 to-cyan-950"
  },
  emerald: {
    id: "emerald",
    name: "Precision Green (Forest & Mint)",
    primaryColor: "#064e3b", // emerald-900
    secondaryColor: "#065f46", // emerald-800
    accentColor: "#10b981", // emerald-500
    bgGradient: "from-emerald-950 via-slate-900 to-teal-900"
  },
  amber: {
    id: "amber",
    name: "Classic Gold (Charcoal & Goldenrod)",
    primaryColor: "#1c1917", // stone-900
    secondaryColor: "#292524", // stone-800
    accentColor: "#d97706", // amber-600
    bgGradient: "from-stone-900 via-zinc-800 to-amber-950"
  }
};

export const SAMPLE_EMPLOYEES: Employee[] = [
  {
    id: "sample-1",
    empId: "LVT-2024-0042",
    name: "Darshan N. G.",
    designation: "Chief Thermal Engineer",
    department: "Vacuum Metallurgy",
    bloodGroup: "O+",
    phone: "9043333522",
    emergencyPhone: "9876543210",
    dob: "1988-10-15",
    doj: "2018-04-12",
    photoUrl: "", // fallback SVG avatar used in UI
    photoZoom: 1,
    photoX: 0,
    photoY: 0,
    company: "Lakshmi Vacuum Technologies Pvt. Ltd.",
    branchId: "lvt-corp"
  },
  {
    id: "sample-2",
    empId: "LVHT-2025-0118",
    name: "Rajesh Kumar S.",
    designation: "Production Manager",
    department: "Heat Treatment",
    bloodGroup: "B+",
    phone: "9945283944",
    emergencyPhone: "9945283900",
    dob: "1991-07-24",
    doj: "2021-11-01",
    photoUrl: "",
    photoZoom: 1.1,
    photoX: 5,
    photoY: -2,
    company: "Lakshmi Vacuum Heat Treaters Pvt. Ltd.",
    branchId: "lvht-peenya"
  },
  {
    id: "sample-3",
    empId: "LVHT-2026-0089",
    name: "Ananya Deshmukh",
    designation: "Lead Quality Specialist",
    department: "Quality Assurance",
    bloodGroup: "A+",
    phone: "9123456780",
    emergencyPhone: "9123456789",
    dob: "1994-03-08",
    doj: "2023-01-15",
    photoUrl: "",
    photoZoom: 1.0,
    photoX: 0,
    photoY: 0,
    company: "Lakshmi Vacuum Heat Treaters Pvt. Ltd.",
    branchId: "lvht-hosur"
  }
];
