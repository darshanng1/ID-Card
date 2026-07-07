/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Employee, Branch, CardTemplate } from "./types";
import { BRANCHES, CARD_THEMES, SAMPLE_EMPLOYEES } from "./constants";
import { IDCardFront } from "./components/IDCardFront";
import { IDCardBack } from "./components/IDCardBack";
import { EmployeeForm } from "./components/EmployeeForm";
import { EmployeeTable } from "./components/EmployeeTable";
// @ts-ignore
import logoPng from "./images/logo/logo.png";
import {
  Printer,
  Sparkles,
  RefreshCw,
  Building2,
  FileDown,
  FileSpreadsheet,
  Settings,
  HelpCircle,
  Eye,
  ArrowLeftRight,
  Upload,
  X,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Info
} from "lucide-react";

export default function App() {
  // --- STATE ---
  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem("lv_employees");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to parse saved employees from localStorage:", e);
      }
    }
    return SAMPLE_EMPLOYEES;
  });

  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(() => {
    return employees[0]?.id || "";
  });

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isNewEmployee, setIsNewEmployee] = useState<boolean>(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  // Styling & global card setup state
  const [themeKey, setThemeKey] = useState<string>(() => {
    return localStorage.getItem("lv_theme_key") || "steel";
  });
  const [qrFormat, setQrFormat] = useState<"vcard" | "text">(() => {
    return (localStorage.getItem("lv_qr_format") as "vcard" | "text") || "vcard";
  });
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [printSelection, setPrintSelection] = useState<"selected" | "all">("selected");
  const [showGuidelines, setShowGuidelines] = useState<boolean>(true);
  
  // --- LOCALSTORAGE PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem("lv_employees", JSON.stringify(employees));
    if (employees.length > 0 && !employees.some((e) => e.id === selectedEmployeeId)) {
      setSelectedEmployeeId(employees[0].id);
    }
  }, [employees]);

  useEffect(() => {
    localStorage.setItem("lv_theme_key", themeKey);
  }, [themeKey]);

  useEffect(() => {
    localStorage.setItem("lv_qr_format", qrFormat);
  }, [qrFormat]);

  // --- DERIVED VALUES ---
  const selectedEmployee = employees.find((e) => e.id === selectedEmployeeId) || employees[0];
  const activeEmployee = isEditing && editingEmployee ? editingEmployee : selectedEmployee;
  const isLVT = activeEmployee ? (activeEmployee.company === "Lakshmi Vacuum Technologies Pvt. Ltd." || activeEmployee.company === "Lakshmi Vacuum Technologies") : true;
  const selectedBranch = activeEmployee
    ? BRANCHES.find((b) => b.id === activeEmployee.branchId) || BRANCHES[0]
    : BRANCHES[0];
  const activeTheme = CARD_THEMES[themeKey] || CARD_THEMES.steel;
  const customLogoUrl = logoPng;

  // --- ACTIONS & HANDLERS ---
  const handleSelectEmployee = (id: string) => {
    setSelectedEmployeeId(id);
    // Auto flip back to front when selecting a different employee
    setIsFlipped(false);
  };

  const handleAddBlankEmployee = () => {
    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      empId: `LVT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      name: "",
      designation: "",
      department: "Heat Treatment",
      bloodGroup: "O+",
      phone: "",
      emergencyPhone: "",
      dob: "1994-01-01",
      doj: new Date().toISOString().slice(0, 10),
      photoUrl: "",
      photoZoom: 1.0,
      photoX: 0,
      photoY: 0,
      company: "Lakshmi Vacuum Technologies Pvt. Ltd.",
      branchId: "lvt-corp"
    };
    setEditingEmployee(newEmp);
    setIsNewEmployee(true);
    setIsEditing(true);
  };

  const handleEditEmployee = (emp: Employee) => {
    setEditingEmployee({ ...emp });
    setIsNewEmployee(false);
    setIsEditing(true);
  };

  const handleDuplicateEmployee = (emp: Employee) => {
    const duplicated: Employee = {
      ...emp,
      id: `emp-${Date.now()}`,
      empId: `${emp.empId}-COPY`,
      name: `${emp.name} (Copy)`
    };
    setEmployees([...employees, duplicated]);
    setSelectedEmployeeId(duplicated.id);
    setIsFlipped(false);
  };

  const handleDeleteEmployee = (id: string) => {
    const updated = employees.filter((e) => e.id !== id);
    setEmployees(updated);
    if (selectedEmployeeId === id && updated.length > 0) {
      setSelectedEmployeeId(updated[0].id);
    }
  };

  const handleSaveEmployee = () => {
    if (!editingEmployee) return;

    if (isNewEmployee) {
      setEmployees([...employees, editingEmployee]);
      setSelectedEmployeeId(editingEmployee.id);
    } else {
      setEmployees(employees.map((e) => (e.id === editingEmployee.id ? editingEmployee : e)));
      setSelectedEmployeeId(editingEmployee.id);
    }

    setIsEditing(false);
    setEditingEmployee(null);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingEmployee(null);
  };

  const handleLoadSamples = () => {
    if (confirm("Would you like to reload sample records? This will preserve your currently saved ones but add standard corporate templates.")) {
      // Avoid exact duplicates
      const filteredSamples = SAMPLE_EMPLOYEES.filter(
        (sample) => !employees.some((e) => e.empId === sample.empId)
      );
      if (filteredSamples.length === 0) {
        alert("Sample employees are already loaded in the database.");
        return;
      }
      setEmployees([...employees, ...filteredSamples]);
    }
  };

  const handleClearAll = () => {
    setEmployees([]);
    setSelectedEmployeeId("");
    setIsEditing(false);
  };

  const handleImportJson = (importedList: Employee[]) => {
    setEmployees(importedList);
    if (importedList.length > 0) {
      setSelectedEmployeeId(importedList[0].id);
    }
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 flex flex-col font-sans select-none antialiased">
      {/* 1. Header (Dynamic Premium Theme matching active company) */}
      <header className={`border-b shadow-2xl sticky top-0 z-40 print:hidden px-6 py-4 transition-all duration-300 ${
        isLVT 
          ? "bg-[#0b1329] border-cyan-500/20 shadow-cyan-950/10" 
          : "bg-[#140e0a] border-orange-500/20 shadow-orange-950/10"
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-left">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-lg transition-all duration-300 shrink-0 border ${
              isLVT 
                ? "bg-gradient-to-br from-cyan-400 to-indigo-600 border-cyan-400/20 shadow-indigo-500/10" 
                : "bg-gradient-to-br from-amber-500 to-orange-600 border-orange-400/20 shadow-orange-500/10"
            }`}>
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-sm font-black text-white tracking-widest uppercase leading-none">
                  {isLVT ? "LAKSHMI VACUUM TECHNOLOGIES" : "LAKSHMI VACUUM HEAT TREATERS PVT. LTD."}
                </h1>
                <span className={`text-[9px] border px-2 py-0.5 rounded-full font-bold uppercase tracking-wider transition-all duration-300 ${
                  isLVT 
                    ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" 
                    : "bg-orange-500/10 text-orange-400 border-orange-500/20"
                }`}>
                  {isLVT ? "LVT DIVISION" : "LVHT DIVISION"}
                </span>
              </div>
              <p className="text-[10px] font-bold text-slate-400 tracking-wider mt-1.5 uppercase">
                {isLVT 
                  ? "Precision Vacuum Furnaces & Systems • ID Card Creator" 
                  : "Commercial Heat Treatment Services • ID Card Creator"
                }
              </p>
            </div>
          </div>

          {/* Real-time Stats inside Header */}
          <div className="flex flex-wrap items-center gap-3">
            <div className={`px-3.5 py-1.5 bg-slate-800/40 rounded-xl text-slate-300 font-bold text-[11px] tracking-wide flex items-center gap-2 border transition-all duration-300 ${
              isLVT ? "border-cyan-500/15" : "border-slate-800"
            } uppercase`}>
              <span className={`w-2 h-2 rounded-full ${isLVT ? "bg-cyan-400 animate-pulse" : "bg-slate-500"}`} />
              LVT: <span className="text-white">{employees.filter(e => e.company === "Lakshmi Vacuum Technologies Pvt. Ltd." || e.company === "Lakshmi Vacuum Technologies").length}</span>
            </div>
            <div className={`px-3.5 py-1.5 bg-slate-800/40 rounded-xl text-slate-300 font-bold text-[11px] tracking-wide flex items-center gap-2 border transition-all duration-300 ${
              !isLVT ? "border-orange-500/15" : "border-slate-800"
            } uppercase`}>
              <span className={`w-2 h-2 rounded-full ${!isLVT ? "bg-orange-400 animate-pulse" : "bg-slate-500"}`} />
              LVHT: <span className="text-white">{employees.filter(e => e.company === "Lakshmi Vacuum Heat Treaters Pvt. Ltd.").length}</span>
            </div>
            <div className={`px-3.5 py-1.5 rounded-xl font-extrabold text-[11px] tracking-wide flex items-center gap-1.5 uppercase border transition-all duration-300 ${
              isLVT 
                ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" 
                : "bg-orange-500/10 text-orange-400 border-orange-500/20"
            }`}>
              <ShieldCheck className="w-4 h-4" />
              Isolated State
            </div>
          </div>
        </div>
      </header>

      {/* 2. Main Dashboard Layout (desktop: 2-column) */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 print:hidden">
        
        {/* LEFT COLUMN: 3D Interactive Badge Preview & Design Customizer (Col Span 5) */}
        <section className="lg:col-span-5 flex flex-col space-y-6">
          
          {/* Card Preview Area */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
            
            {/* Top Preview Controls */}
            <div className="w-full flex items-center justify-between mb-5 border-b border-slate-100 pb-3">
              <span className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-cyan-600" />
                Dual-Sided Badge Visualizer
              </span>
              
              <button
                type="button"
                onClick={() => setIsFlipped(!isFlipped)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition text-xs font-bold flex items-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                Flip to {isFlipped ? "Front" : "Back"}
              </button>
            </div>

            {activeEmployee ? (
              /* Perspective Card Wrapper for realistic 3D rotate */
              <div className="perspective-1000 w-[320px] h-[504px] my-4 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                <div
                  className={`relative w-full h-full preserve-3d duration-700 transition-transform ${
                    isFlipped ? "rotate-y-180" : ""
                  }`}
                >
                  {/* FRONT SIDE OF CARD */}
                  <div className="absolute inset-0 w-full h-full backface-hidden">
                    <IDCardFront
                      employee={activeEmployee}
                      branch={selectedBranch}
                      theme={activeTheme}
                      customLogoUrl={customLogoUrl}
                    />
                  </div>

                  {/* BACK SIDE OF CARD */}
                  <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
                    <IDCardBack
                      employee={activeEmployee}
                      branch={selectedBranch}
                      theme={activeTheme}
                      qrFormat={qrFormat}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-[320px] h-[504px] bg-slate-50 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-slate-400">
                <CreditCard className="w-16 h-16 stroke-[1.25] text-slate-300 mb-2.5" />
                <p className="text-sm font-bold text-slate-500">No Roster Selected</p>
                <p className="text-xs text-slate-400 mt-1">
                  Add an employee or load samples using the buttons on the right to preview their badge.
                </p>
              </div>
            )}

            {/* Instruction helper tag */}
            {activeEmployee && (
              <p className="text-[10px] text-slate-400 mt-3 font-semibold uppercase tracking-wider">
                💡 Click the badge or flip button to rotate
              </p>
            )}
          </div>

          {/* Design Themes & Layout Settings Customizer */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 space-y-5 text-left">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-3.5">
              <Settings className="w-4 h-4 text-cyan-600" />
              Badge Customization Studio
            </h3>

            {/* A. Select Card Theme Palette */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Industrial Color Theme
              </label>
              <div className="grid grid-cols-1 gap-2">
                {Object.values(CARD_THEMES).map((theme) => {
                  const isSelected = themeKey === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setThemeKey(theme.id)}
                      className={`w-full p-3 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                        isSelected
                          ? "border-slate-900 bg-slate-50 shadow-sm"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-5 h-5 rounded-full border border-white shadow-inner flex shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.accentColor})`
                          }}
                        />
                        <span className="text-xs font-extrabold text-slate-700 truncate">{theme.name}</span>
                      </div>
                      {isSelected && (
                        <CheckCircle2 className="w-4.5 h-4.5 text-slate-900 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* B. Backside QR Scanning Format */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                QR Code Scanning Protocol
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setQrFormat("vcard")}
                  className={`p-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                    qrFormat === "vcard"
                      ? "border-slate-900 bg-slate-50 text-slate-950 shadow-sm font-extrabold"
                      : "border-slate-200 hover:border-slate-300 text-slate-500"
                  }`}
                >
                  vCard (Contacts Sync)
                </button>
                <button
                  type="button"
                  onClick={() => setQrFormat("text")}
                  className={`p-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                    qrFormat === "text"
                      ? "border-slate-900 bg-slate-50 text-slate-950 shadow-sm font-extrabold"
                      : "border-slate-200 hover:border-slate-300 text-slate-500"
                  }`}
                >
                  Plain Profile details
                </button>
              </div>
            </div>

            {/* C. Printable Configuration Action */}
            <div className="pt-4 border-t border-slate-100 space-y-3.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Print Studio Settings
              </label>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPrintSelection("selected")}
                  className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                    printSelection === "selected"
                      ? "border-slate-900 bg-slate-50 text-slate-900 font-extrabold"
                      : "border-slate-200 text-slate-500"
                  }`}
                >
                  Print Selected Only
                </button>
                <button
                  type="button"
                  onClick={() => setPrintSelection("all")}
                  className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                    printSelection === "all"
                      ? "border-slate-900 bg-slate-50 text-slate-900 font-extrabold"
                      : "border-slate-200 text-slate-500"
                  }`}
                >
                  Print Full Active list
                </button>
              </div>

              <button
                type="button"
                onClick={triggerPrint}
                disabled={employees.length === 0}
                className={`w-full py-3.5 px-4 font-black rounded-xl text-xs transition shadow-md flex items-center justify-center gap-2 uppercase tracking-wider ${
                  employees.length > 0
                    ? "bg-slate-900 hover:bg-slate-800 text-white active:scale-95 cursor-pointer shadow-slate-900/10"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                }`}
              >
                <Printer className="w-4 h-4 text-cyan-400" />
                Launch Print Window
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Employee Form Editor OR Employee Roster (Col Span 7) */}
        <section className="lg:col-span-7 flex flex-col space-y-6 text-left">
          {/* A. If Editing: Show Employee Input Form */}
          {isEditing && editingEmployee ? (
            <EmployeeForm
              employee={editingEmployee}
              onChange={setEditingEmployee}
              onSave={handleSaveEmployee}
              onCancel={handleCancelEdit}
              isNew={isNewEmployee}
            />
          ) : (
            /* B. Else: Show Employee Database Grid Table */
            <EmployeeTable
              employees={employees}
              selectedEmployeeId={selectedEmployeeId}
              onSelectEmployee={handleSelectEmployee}
              onEditEmployee={handleEditEmployee}
              onDeleteEmployee={handleDeleteEmployee}
              onDuplicateEmployee={handleDuplicateEmployee}
              onAddBlankEmployee={handleAddBlankEmployee}
              onLoadSamples={handleLoadSamples}
              onClearAll={handleClearAll}
              onImportJson={handleImportJson}
            />
          )}

          {/* Help & Print Guide Section */}
          {showGuidelines && (
            <div className="bg-white rounded-3xl border border-slate-150/80 shadow-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <HelpCircle className="w-4.5 h-4.5 text-cyan-500 animate-pulse" />
                  Industrial Production & PDF Laminating Guidelines
                </span>
                <button
                  type="button"
                  onClick={() => setShowGuidelines(false)}
                  className="text-slate-400 hover:text-slate-600 transition p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-500 leading-relaxed">
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
                    <p className="text-left">
                      <strong>Precision PDF Export:</strong> When the Print dialog opens, change the <strong>Destination</strong> to <strong>Save as PDF</strong>. Ensure <strong>Margins</strong> are set to <strong>None</strong> and <strong>Background graphics</strong> is <strong>checked</strong> to preserve gradients and themes perfectly.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
                    <p className="text-left">
                      <strong>Standard CR80 ID Card Sizing:</strong> Generates vertical coordinates matching 54mm x 85.6mm standard physical badges. Set printer scale to <strong>100% (Actual Size)</strong> in your print driver.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
                    <p className="text-left">
                      <strong>Fold & Laminate Method:</strong> Cards are printed side-by-side with a central dashed fold line. Cut them together, fold along the line, place a PVC card blank inside, and pass through a laminator.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
                    <p className="text-left">
                      <strong>Dynamic Contact Scanning:</strong> Backside QR codes automatically package employee credentials. Format as <strong>vCard</strong> so security teams can instantly save employee contacts to smartphones with one scan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* 3. Footer (Unobtrusive) */}
      <footer className="bg-white border-t border-slate-100 py-4 text-center text-xs text-slate-400 font-medium print:hidden uppercase tracking-widest">
        <span>© {new Date().getFullYear()} Lakshmi Vacuum Technologies • Security Division</span>
      </footer>

      {/* =======================================================
          4. PRINT LAYOUT PORTAL: Only visible during physical prints
          ======================================================= */}
      <div id="id-card-print-area" className="hidden print:block">
        {printSelection === "selected" && selectedEmployee ? (
          // Print single selected employee ID card (Front & Back)
          <div className="flex items-center justify-center min-h-screen bg-white">
            <div className="flex items-center gap-1.5 border border-dashed border-slate-300 p-4 rounded-3xl bg-white">
              {/* Front Badge */}
              <div className="scale-95 origin-center">
                <IDCardFront
                  employee={selectedEmployee}
                  branch={selectedBranch}
                  theme={activeTheme}
                  customLogoUrl={customLogoUrl}
                  isPrinting={true}
                />
              </div>

              {/* Fold Divider line with guide arrows */}
              <div className="flex flex-col items-center justify-center px-1">
                <div className="w-0.5 h-[480px] border-l-2 border-dashed border-slate-400" />
                <span className="text-[8px] font-mono font-bold text-slate-400 rotate-90 uppercase tracking-widest mt-1 whitespace-nowrap">
                  ✂️ Fold & Laminate
                </span>
              </div>

              {/* Back Badge */}
              <div className="scale-95 origin-center">
                <IDCardBack
                  employee={selectedEmployee}
                  branch={selectedBranch}
                  theme={activeTheme}
                  qrFormat={qrFormat}
                />
              </div>
            </div>
          </div>
        ) : (
          // Bulk Print All active Roster
          <div className="flex flex-col gap-12 p-8 bg-white justify-center items-center">
            {employees.map((emp, index) => {
              const empBranch = BRANCHES.find((b) => b.id === emp.branchId) || BRANCHES[0];
              return (
                <div
                  key={emp.id}
                  className={`flex items-center gap-1.5 border border-dashed border-slate-300 p-4 rounded-3xl bg-white ${
                    index > 0 && index % 2 === 0 ? "break-before-page" : ""
                  }`}
                  style={{ pageBreakAfter: "always" }}
                >
                  {/* Front Badge */}
                  <div className="scale-95 origin-center">
                    <IDCardFront
                      employee={emp}
                      branch={empBranch}
                      theme={activeTheme}
                      customLogoUrl={customLogoUrl}
                      isPrinting={true}
                    />
                  </div>

                  {/* Fold Divider line */}
                  <div className="flex flex-col items-center justify-center px-1">
                    <div className="w-0.5 h-[480px] border-l-2 border-dashed border-slate-400" />
                    <span className="text-[8px] font-mono font-bold text-slate-400 rotate-90 uppercase tracking-widest mt-1 whitespace-nowrap">
                      ✂️ Fold & Laminate
                    </span>
                  </div>

                  {/* Back Badge */}
                  <div className="scale-95 origin-center">
                    <IDCardBack
                      employee={emp}
                      branch={empBranch}
                      theme={activeTheme}
                      qrFormat={qrFormat}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
