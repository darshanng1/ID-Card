/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { Employee } from "../types";
import { BRANCHES } from "../constants";
import { 
  Search, 
  Edit2, 
  Trash2, 
  Plus, 
  Users, 
  Download, 
  Upload, 
  Copy, 
  RotateCcw,
  Building2,
  MapPin,
  ChevronRight,
  Filter,
  CheckCircle2,
  Factory,
  Globe,
  Phone,
  LayoutGrid,
  List,
  Flame,
  Zap,
  Briefcase
} from "lucide-react";

interface EmployeeTableProps {
  employees: Employee[];
  selectedEmployeeId: string;
  onSelectEmployee: (id: string) => void;
  onEditEmployee: (employee: Employee) => void;
  onDeleteEmployee: (id: string) => void;
  onDuplicateEmployee: (employee: Employee) => void;
  onAddBlankEmployee: () => void;
  onLoadSamples: () => void;
  onClearAll: () => void;
  onImportJson: (imported: Employee[]) => void;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  selectedEmployeeId,
  onSelectEmployee,
  onEditEmployee,
  onDeleteEmployee,
  onDuplicateEmployee,
  onAddBlankEmployee,
  onLoadSamples,
  onClearAll,
  onImportJson
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBranchFilter, setSelectedBranchFilter] = useState<string>("all");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Dynamic Count Calculators
  const totalCount = employees.length;
  
  const getBranchCount = (branchId: string) => {
    return employees.filter(emp => emp.branchId === branchId).length;
  };

  const getCompanyCount = (company: "Lakshmi Vacuum Technologies" | "Lakshmi Vacuum Heat Treaters Pvt. Ltd.") => {
    const canonicalCompany = company === "Lakshmi Vacuum Technologies" ? "Lakshmi Vacuum Technologies Pvt. Ltd." : company;
    return employees.filter(emp => {
      const empCompany = emp.company === "Lakshmi Vacuum Technologies" ? "Lakshmi Vacuum Technologies Pvt. Ltd." : emp.company;
      return empCompany === canonicalCompany;
    }).length;
  };

  // Branch separation data
  const lvtBranches = BRANCHES.filter(b => b.company === "Lakshmi Vacuum Technologies Pvt. Ltd.");
  const lvhtBranches = BRANCHES.filter(b => b.company === "Lakshmi Vacuum Heat Treaters Pvt. Ltd.");

  // Filter employees branch-wise first, then search-wise
  const branchFilteredEmployees = employees.filter(emp => {
    if (selectedBranchFilter === "all") return true;
    if (selectedBranchFilter === "lvt") return emp.company === "Lakshmi Vacuum Technologies Pvt. Ltd." || emp.company === "Lakshmi Vacuum Technologies";
    if (selectedBranchFilter === "lvht") return emp.company === "Lakshmi Vacuum Heat Treaters Pvt. Ltd.";
    return emp.branchId === selectedBranchFilter;
  });

  const finalFilteredEmployees = branchFilteredEmployees.filter(emp => {
    const q = searchQuery.toLowerCase();
    return (
      emp.name.toLowerCase().includes(q) ||
      emp.empId.toLowerCase().includes(q) ||
      emp.designation.toLowerCase().includes(q) ||
      emp.department.toLowerCase().includes(q)
    );
  });

  // Export current roster to JSON file
  const handleExportJson = () => {
    try {
      const dataStr = JSON.stringify(employees, null, 2);
      const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
      const exportFileDefaultName = `lakshmi_vacuum_roster_${new Date().toISOString().slice(0, 10)}.json`;
      
      const linkElement = document.createElement("a");
      linkElement.setAttribute("href", dataUri);
      linkElement.setAttribute("download", exportFileDefaultName);
      linkElement.click();
    } catch (err) {
      alert("Failed to export data.");
    }
  };

  // Import roster from JSON file
  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed)) {
          const isValid = parsed.every(item => item && typeof item === "object" && "empId" in item && "name" in item);
          if (isValid) {
            onImportJson(parsed as Employee[]);
            alert(`Successfully imported ${parsed.length} employee records!`);
          } else {
            alert("Invalid roster file structure. Please upload a valid JSON exported from this app.");
          }
        } else {
          alert("Invalid file format. File must contain an array of employees.");
        }
      } catch (err) {
        alert("Error parsing JSON file. Make sure it's a valid JSON database.");
      }
    };
    reader.readAsText(file);
  };

  const getBranchName = (branchId: string) => {
    const branch = BRANCHES.find(b => b.id === branchId);
    return branch ? branch.name : "Unknown Branch";
  };

  const getBranchCity = (branchName: string) => {
    if (branchName.toLowerCase().includes("nelamangala")) return "Nelamangala";
    if (branchName.toLowerCase().includes("peenya")) return "Peenya";
    if (branchName.toLowerCase().includes("hosur")) return "Hosur";
    if (branchName.toLowerCase().includes("manesar") || branchName.toLowerCase().includes("gurugram")) return "Gurugram";
    if (branchName.toLowerCase().includes("coimbatore")) return "Coimbatore";
    if (branchName.toLowerCase().includes("vasai")) return "Vasai";
    if (branchName.toLowerCase().includes("noida")) return "Noida";
    return "India";
  };

  // Department Styling Helper
  const getDeptColor = (dept: string) => {
    const d = dept.toLowerCase();
    if (d.includes("metallurgy") || d.includes("vacuum")) {
      return "bg-cyan-50/70 text-cyan-700 border-cyan-100/60";
    }
    if (d.includes("heat") || d.includes("furnace") || d.includes("treatment")) {
      return "bg-orange-50/70 text-orange-700 border-orange-100/60";
    }
    if (d.includes("quality") || d.includes("assurance")) {
      return "bg-rose-50/70 text-rose-700 border-rose-100/60";
    }
    if (d.includes("research") || d.includes("development") || d.includes("engineer")) {
      return "bg-indigo-50/70 text-indigo-700 border-indigo-100/60";
    }
    return "bg-slate-50 text-slate-600 border-slate-100";
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-150 shadow-2xl overflow-hidden flex flex-col min-h-[550px]">
      
      {/* 1. Header Actions */}
      <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-950 to-slate-900 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h2 className="text-sm font-black tracking-widest text-slate-200 uppercase">
              PLANT ROSTER & EMPLOYEE DATABASE
            </h2>
          </div>
          <p className="text-[11px] text-slate-400 font-medium mt-1 uppercase tracking-wider">
            Secured Corporate Registry • Isolated Branch Environments
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onLoadSamples}
            className="text-[10px] font-black text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-2 border border-slate-800 rounded-xl transition flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
            title="Load dummy profiles to test"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
            Generate Samples
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            disabled={employees.length === 0}
            className={`text-[10px] font-black px-3 py-2 border rounded-xl transition flex items-center gap-1.5 uppercase tracking-wider ${
              employees.length > 0
                ? "text-cyan-400 hover:bg-slate-800 border-slate-800 cursor-pointer"
                : "text-slate-600 border-slate-900 cursor-not-allowed"
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            Backup Database
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-[10px] font-black text-cyan-400 hover:bg-slate-800 border border-slate-800 px-3 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
          >
            <Upload className="w-3.5 h-3.5" />
            Restore Database
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImportJson}
              accept=".json"
              className="hidden"
            />
          </button>

          <button
            type="button"
            onClick={onAddBlankEmployee}
            className="text-[10px] font-black bg-cyan-500 hover:bg-cyan-600 text-slate-950 px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-lg shadow-cyan-500/20 uppercase tracking-wider"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            New Profile
          </button>
        </div>
      </div>

      {/* 2. Visual Branch Separation (PREMIUM CARD HUB) */}
      <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-cyan-600" />
            Isolate Database Branch-Wise
          </span>
          <button
            type="button"
            onClick={() => setSelectedBranchFilter("all")}
            className={`text-[10px] font-black px-3 py-1 rounded-full border transition uppercase tracking-wider ${
              selectedBranchFilter === "all"
                ? "bg-slate-900 border-slate-900 text-white"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            Show All Plants ({totalCount})
          </button>
        </div>

        {/* Brand/Plant Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* LVT COMPANY HUB */}
          <div className="bg-white p-4.5 rounded-2xl border border-slate-150/80 shadow-sm flex flex-col space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <button
                type="button"
                onClick={() => setSelectedBranchFilter("lvt")}
                className="flex items-center gap-2 group text-left"
              >
                <div className="w-6 h-6 rounded-lg bg-indigo-50 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 text-indigo-600" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide group-hover:text-indigo-600 transition">
                    Lakshmi Vacuum Technologies Pvt. Ltd.
                  </h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">LVT Division</p>
                </div>
              </button>
              <span className="text-[10px] font-extrabold bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full">
                {employees.filter(emp => emp.company === "Lakshmi Vacuum Technologies Pvt. Ltd." || emp.company === "Lakshmi Vacuum Technologies").length} Staff
              </span>
            </div>

            {/* Sub Branches micro-cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {lvtBranches.map((branch) => {
                const isSelected = selectedBranchFilter === branch.id;
                const count = getBranchCount(branch.id);
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setSelectedBranchFilter(branch.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-md scale-[1.02]"
                        : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-[9px] font-black uppercase tracking-wider ${isSelected ? "text-indigo-200" : "text-indigo-600"}`}>
                        {getBranchCity(branch.name)}
                      </span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${isSelected ? "bg-white text-indigo-700" : "bg-slate-200 text-slate-600"}`}>
                        {count}
                      </span>
                    </div>
                    <p className={`text-[10px] font-extrabold mt-1 truncate ${isSelected ? "text-white" : "text-slate-800"}`}>
                      {branch.name.replace("Lakshmi Vacuum Technologies - ", "")}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* LVHT COMPANY HUB */}
          <div className="bg-white p-4.5 rounded-2xl border border-slate-150/80 shadow-sm flex flex-col space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <button
                type="button"
                onClick={() => setSelectedBranchFilter("lvht")}
                className="flex items-center gap-2 group text-left"
              >
                <div className="w-6 h-6 rounded-lg bg-orange-50 flex items-center justify-center">
                  <Flame className="w-3.5 h-3.5 text-orange-600" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide group-hover:text-orange-600 transition">
                    Lakshmi Vacuum Heat Treaters
                  </h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">LVHT Division</p>
                </div>
              </button>
              <span className="text-[10px] font-extrabold bg-orange-50 text-orange-700 px-2.5 py-0.5 rounded-full">
                {getCompanyCount("Lakshmi Vacuum Heat Treaters Pvt. Ltd.")} Staff
              </span>
            </div>

            {/* Sub Branches micro-cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {lvhtBranches.map((branch) => {
                const isSelected = selectedBranchFilter === branch.id;
                const count = getBranchCount(branch.id);
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setSelectedBranchFilter(branch.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-orange-600 border-orange-600 text-white shadow-md scale-[1.02]"
                        : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-[8px] font-black uppercase tracking-widest ${isSelected ? "text-orange-200" : "text-orange-600"}`}>
                        {getBranchCity(branch.name)}
                      </span>
                      <span className={`text-[8px] font-bold px-1.2 py-0.2 rounded-full ${isSelected ? "bg-white text-orange-700" : "bg-slate-200 text-slate-600"}`}>
                        {count}
                      </span>
                    </div>
                    <p className={`text-[9.5px] font-extrabold mt-1 truncate ${isSelected ? "text-white" : "text-slate-800"}`} title={branch.name}>
                      {branch.name.replace(" Branch", "").replace(" Plant", "")}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Main Interactive Directory Table */}
      <div className="flex flex-col flex-1 min-w-0">
        
        {/* Subheader Filter Status & Search */}
        <div className="p-4 bg-slate-100/30 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          {/* Search query box */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search filtered roster by Name, ID, Dept..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
            />
          </div>

          {/* Table status badge */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-slate-500 bg-slate-100/80 border border-slate-200/50 px-2.5 py-1.5 rounded-xl uppercase tracking-wider">
              {selectedBranchFilter === "all" ? (
                "ALL DEPARTMENTS DATABASE"
              ) : selectedBranchFilter === "lvt" || selectedBranchFilter === "lvht" ? (
                `SHOWING DIVISION: ${selectedBranchFilter.toUpperCase()}`
              ) : (
                `PLANT ISOLATION ACTIVE: ${getBranchName(selectedBranchFilter).toUpperCase()}`
              )}
            </span>

            <span className="text-[10px] font-black text-slate-400 bg-white border px-2.5 py-1.5 rounded-xl">
              {finalFilteredEmployees.length} of {totalCount} RECORDS MATCHED
            </span>

            {employees.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (confirm("Are you absolutely sure you want to delete ALL employee records? This action cannot be undone.")) {
                    onClearAll();
                  }
                }}
                className="text-[10px] font-extrabold text-red-600 hover:text-red-700 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition uppercase tracking-wider"
              >
                Purge Database
              </button>
            )}
          </div>
        </div>

        {/* Selected Branch Detail Card Banner */}
        {selectedBranchFilter !== "all" && selectedBranchFilter !== "lvt" && selectedBranchFilter !== "lvht" && (
          <div className="mx-6 mt-4 p-3.5 bg-slate-900 text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md border border-slate-800">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div className="text-left">
                <h5 className="text-xs font-black uppercase tracking-wider">
                  {getBranchName(selectedBranchFilter)}
                </h5>
                <p className="text-[9px] text-slate-400 leading-normal max-w-xl mt-0.5 font-medium">
                  {BRANCHES.find(b => b.id === selectedBranchFilter)?.address}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-[8px] font-mono block text-slate-400 uppercase tracking-widest font-bold">Contact Node</span>
              <a href={`tel:${BRANCHES.find(b => b.id === selectedBranchFilter)?.phone}`} className="text-[10.5px] font-extrabold text-cyan-300 flex items-center gap-1 mt-0.5 hover:underline">
                <Phone className="w-3 h-3" />
                {BRANCHES.find(b => b.id === selectedBranchFilter)?.phone}
              </a>
            </div>
          </div>
        )}

        {/* Table Container */}
        <div className="flex-1 overflow-x-auto min-h-[350px]">
          {finalFilteredEmployees.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-16 text-slate-400">
              <Users className="w-12 h-12 stroke-[1.25] text-slate-300 mb-2.5" />
              <p className="text-sm font-extrabold text-slate-600 uppercase">No roster entries found</p>
              <p className="text-xs text-slate-400 text-center max-w-sm mt-1 leading-normal">
                No records match the current filters. Click "Generate Samples" above to preload professional credentials.
              </p>
            </div>
          ) : (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 uppercase tracking-widest font-extrabold text-[9px] border-b border-slate-100">
                  <th className="px-5 py-3">Employee Detail</th>
                  <th className="px-4 py-3">Sub-Branch Plant</th>
                  <th className="px-4 py-3">Designation</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-5 py-3 text-right">Options</th>
                </tr>
              </thead>
              <tbody>
                {finalFilteredEmployees.map((emp) => {
                  const isSelected = emp.id === selectedEmployeeId;
                  return (
                    <tr
                      key={emp.id}
                      className={`border-b border-slate-100 hover:bg-slate-50/70 transition cursor-pointer ${
                        isSelected ? "bg-slate-950/5 hover:bg-slate-950/10 font-medium" : ""
                      }`}
                      onClick={() => onSelectEmployee(emp.id)}
                    >
                      {/* Profile Details */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full overflow-hidden flex items-center justify-center shrink-0 border ${
                              isSelected ? "border-slate-800 shadow" : "border-slate-200"
                            }`}
                          >
                            {emp.photoUrl ? (
                              <img
                                src={emp.photoUrl}
                                alt={emp.name}
                                className="w-full h-full object-cover scale-105"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-full h-full bg-slate-100 text-slate-500 font-bold flex items-center justify-center text-[10px] uppercase">
                                {emp.name.slice(0, 2) || "EM"}
                              </div>
                            )}
                          </div>
                          <div className="text-left">
                            <p className="font-black text-slate-900 text-sm leading-tight uppercase flex items-center gap-1.5">
                              {emp.name || "Unnamed Employee"}
                              {isSelected && (
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 animate-pulse" />
                              )}
                            </p>
                            <p className="font-mono text-[10px] text-slate-400 mt-0.5 font-semibold">
                              ID: {emp.empId || "TEMP-XXXX"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Company Details */}
                      <td className="px-4 py-4">
                        <div className="text-left">
                          <p className="font-bold text-slate-800 text-[11px] truncate max-w-[150px]">
                            {getBranchName(emp.branchId).replace("Lakshmi Vacuum Technologies - ", "").replace("Branch", "").replace("Plant", "")}
                          </p>
                          <p className="text-[9px] text-slate-400 truncate max-w-[150px] font-semibold uppercase tracking-wider mt-0.5">
                            {emp.company === "Lakshmi Vacuum Technologies Pvt. Ltd." || emp.company === "Lakshmi Vacuum Technologies" ? "LVT Division" : "LVHT Division"}
                          </p>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-4 py-4 font-extrabold text-slate-700 text-[11px] uppercase tracking-wide">
                        {emp.designation || "SYSTEM ENGINEER"}
                      </td>

                      {/* Department */}
                      <td className="px-4 py-4">
                        <span className={`px-2.5 py-1 rounded-md border text-[9px] font-extrabold uppercase tracking-wide whitespace-nowrap ${getDeptColor(emp.department)}`}>
                          {emp.department || "GENERAL"}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1">
                          {/* Copy Profile */}
                          <button
                            type="button"
                            onClick={() => onDuplicateEmployee(emp)}
                            className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                            title="Duplicate Profile"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit profile */}
                          <button
                            type="button"
                            onClick={() => onEditEmployee(emp)}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition cursor-pointer"
                            title="Edit Record"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete profile */}
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete ${emp.name || "this employee"}?`)) {
                                onDeleteEmployee(emp.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                            title="Delete Record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
