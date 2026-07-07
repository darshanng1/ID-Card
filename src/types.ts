/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CompanyType = "Lakshmi Vacuum Technologies Pvt. Ltd." | "Lakshmi Vacuum Heat Treaters Pvt. Ltd.";

export interface Branch {
  id: string;
  company: CompanyType;
  name: string;
  address: string;
  phone?: string;
}

export interface Employee {
  id: string; // Internal state ID
  empId: string; // Actual Employee ID (e.g. LVT-2026-081)
  name: string;
  designation: string;
  department: string;
  bloodGroup: string;
  phone: string;
  emergencyPhone?: string;
  dob: string;
  doj: string;
  photoUrl: string; // Base64 or local object URL
  photoZoom: number; // For manual scaling in the crop view
  photoX: number; // Offset X
  photoY: number; // Offset Y
  company: CompanyType;
  branchId: string;
  signatureUrl?: string; // Optional authorized signature
}

export type ThemeType = "steel" | "thermal" | "ocean" | "emerald" | "amber";

export interface CardTemplate {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgGradient: string;
}
