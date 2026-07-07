/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from "react";
import { Employee, Branch, CompanyType } from "../types";
import { BRANCHES, BLOOD_GROUPS, DEPARTMENTS } from "../constants";
import { Upload, X, RotateCcw, ShieldAlert, Sliders, ChevronDown } from "lucide-react";

interface EmployeeFormProps {
  employee: Employee;
  onChange: (updated: Employee) => void;
  onSave: () => void;
  onCancel?: () => void;
  isNew: boolean;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  employee,
  onChange,
  onSave,
  onCancel,
  isNew
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [filteredBranches, setFilteredBranches] = useState<Branch[]>([]);

  // Filter branches when company changes
  useEffect(() => {
    const branchesForCompany = BRANCHES.filter(b => b.company === employee.company);
    setFilteredBranches(branchesForCompany);

    // If current branchId is not in the filtered list, auto-select the first one
    if (branchesForCompany.length > 0 && !branchesForCompany.some(b => b.id === employee.branchId)) {
      onChange({ ...employee, branchId: branchesForCompany[0].id });
    }
  }, [employee.company]);

  // Handle text field changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onChange({
      ...employee,
      [name]: value
    });
  };

  // Convert uploaded image to base64
  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (PNG, JPG/JPEG, WEBP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onChange({
        ...employee,
        photoUrl: reader.result as string,
        photoZoom: 1.0,
        photoX: 0,
        photoY: 0
      });
    };
    reader.onerror = () => {
      alert("Error reading file.");
    };
    reader.readAsDataURL(file);
  };

  // Upload/Drag & Drop Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleRemovePhoto = () => {
    onChange({
      ...employee,
      photoUrl: "",
      photoZoom: 1.0,
      photoX: 0,
      photoY: 0
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Slider adjustments for the photo cropping
  const handleSliderChange = (name: "photoZoom" | "photoX" | "photoY", val: number) => {
    onChange({
      ...employee,
      [name]: val
    });
  };

  const handleResetPhotoOffsets = () => {
    onChange({
      ...employee,
      photoZoom: 1.0,
      photoX: 0,
      photoY: 0
    });
  };

  const isFormValid = 
    employee.name.trim() !== "" && 
    employee.empId.trim() !== "" && 
    employee.designation.trim() !== "" && 
    employee.department.trim() !== "";

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-6 space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {isNew ? "Create Employee ID Card" : "Edit Employee ID Card"}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Provide the employee details to build their dual-sided professional badge.
          </p>
        </div>
        {!isNew && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition px-3 py-1 bg-slate-50 rounded-lg hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isFormValid) onSave();
        }}
        className="space-y-6"
      >
        {/* Section 1: Photo Upload with Alignment Sliders */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Employee Badge Photo
          </label>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {/* Upload Area (Col span 7) */}
            <div className="md:col-span-6">
              {!employee.photoUrl ? (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[140px] ${
                    isDragging
                      ? "border-indigo-500 bg-indigo-50/50"
                      : "border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                  <Upload className="w-8 h-8 text-slate-400 mb-2.5 animate-bounce-slow" />
                  <p className="text-xs font-bold text-slate-700">Drag & Drop Employee Photo</p>
                  <p className="text-[10px] text-slate-400 mt-1">Or click to browse from device</p>
                  <span className="text-[9px] px-2 py-0.5 bg-slate-200/60 rounded font-medium mt-3 text-slate-500 uppercase tracking-wider">
                    Fits JPG / PNG / WEBP
                  </span>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col space-y-3.5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-indigo-500" />
                      Align and Position Photo
                    </span>
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="text-slate-400 hover:text-red-500 transition p-1 rounded-full hover:bg-slate-200"
                      title="Remove image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Positioning Sliders */}
                  <div className="space-y-3 text-xs">
                    {/* Zoom Slider */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-500 font-medium text-[11px]">
                        <span>Zoom / Scale ({employee.photoZoom.toFixed(1)}x)</span>
                        <button
                          type="button"
                          onClick={handleResetPhotoOffsets}
                          className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 text-[10px]"
                        >
                          <RotateCcw className="w-2.5 h-2.5" /> Reset
                        </button>
                      </div>
                      <input
                        type="range"
                        min="0.5"
                        max="3"
                        step="0.05"
                        value={employee.photoZoom}
                        onChange={(e) => handleSliderChange("photoZoom", parseFloat(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>

                    {/* Horizontal Offset */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-500 font-medium text-[11px]">
                        <span>Horizontal Shift ({employee.photoX}px)</span>
                      </div>
                      <input
                        type="range"
                        min="-150"
                        max="150"
                        step="1"
                        value={employee.photoX}
                        onChange={(e) => handleSliderChange("photoX", parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>

                    {/* Vertical Offset */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-500 font-medium text-[11px]">
                        <span>Vertical Shift ({employee.photoY}px)</span>
                      </div>
                      <input
                        type="range"
                        min="-150"
                        max="150"
                        step="1"
                        value={employee.photoY}
                        onChange={(e) => handleSliderChange("photoY", parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnail Live Alignment Preview (Col span 5) */}
            <div className="md:col-span-6 flex flex-col items-center justify-center p-3.5 bg-slate-50 rounded-xl border border-slate-100 min-h-[140px]">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Live Photo Frame</span>
              <div className="w-[85px] h-[106px] rounded-md overflow-hidden border bg-white border-indigo-200 flex items-center justify-center relative shadow">
                {employee.photoUrl ? (
                  <img
                    src={employee.photoUrl}
                    alt="crop preview"
                    className="absolute max-w-none pointer-events-none"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transform: `scale(${employee.photoZoom}) translate(${employee.photoX}px, ${employee.photoY}px)`,
                      transformOrigin: "center center"
                    }}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <Upload className="w-5 h-5 text-slate-300" />
                )}
              </div>
              <p className="text-[9px] text-slate-400 text-center mt-2 font-medium">
                Adjust the sliders to crop & center the face.
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: General Corporate Identity */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Corporate Assignment
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Company */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Company Name</label>
              <div className="relative">
                <select
                  name="company"
                  value={employee.company}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  <option value="Lakshmi Vacuum Technologies Pvt. Ltd.">Lakshmi Vacuum Technologies Pvt. Ltd.</option>
                  <option value="Lakshmi Vacuum Heat Treaters Pvt. Ltd.">Lakshmi Vacuum Heat Treaters Pvt. Ltd.</option>
                </select>
                <ChevronDown className="absolute right-3 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Branch */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Assigned Branch & Plant</label>
              <div className="relative">
                <select
                  name="branchId"
                  value={employee.branchId}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  {filteredBranches.map(branch => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Render selected branch address as helper text */}
          {employee.branchId && (
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-[11px] text-slate-500 text-left">
              <span className="font-bold text-slate-700 block uppercase tracking-wider text-[9px] mb-0.5">
                Official Branch Address:
              </span>
              {BRANCHES.find(b => b.id === employee.branchId)?.address}
            </div>
          )}
        </div>

        {/* Section 3: Employee Structural Fields */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Employee Credentials
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Employee Full Name *</label>
              <input
                type="text"
                name="name"
                value={employee.name}
                onChange={handleInputChange}
                placeholder="e.g. Darshan N. G."
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                required
              />
            </div>

            {/* Employee ID */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Employee ID Number *</label>
              <input
                type="text"
                name="empId"
                value={employee.empId}
                onChange={handleInputChange}
                placeholder="e.g. LVT-2024-0042"
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono font-semibold"
                required
              />
            </div>

            {/* Designation */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Designation / Role *</label>
              <input
                type="text"
                name="designation"
                value={employee.designation}
                onChange={handleInputChange}
                placeholder="e.g. Lead Thermal Engineer"
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                required
              />
            </div>

            {/* Department */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Department *</label>
              <div className="relative">
                <select
                  name="department"
                  value={employee.department}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none cursor-pointer"
                  required
                >
                  <option value="">Select Department</option>
                  {DEPARTMENTS.map(dept => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Mobile Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={employee.phone}
                onChange={handleInputChange}
                placeholder="e.g. 9043333522"
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono"
              />
            </div>

            {/* Emergency Contact */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Emergency Phone Number</label>
              <input
                type="tel"
                name="emergencyPhone"
                value={employee.emergencyPhone || ""}
                onChange={handleInputChange}
                placeholder="e.g. 9876543210"
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono"
              />
            </div>

            {/* Blood Group */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Blood Group</label>
              <div className="relative">
                <select
                  name="bloodGroup"
                  value={employee.bloodGroup}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none cursor-pointer"
                >
                  {BLOOD_GROUPS.map(bg => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Date of Birth */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={employee.dob}
                onChange={handleInputChange}
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono cursor-pointer"
              />
            </div>

            {/* Date of Joining */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-600">Date of Joining</label>
              <input
                type="date"
                name="doj"
                value={employee.doj}
                onChange={handleInputChange}
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-5 border-t border-slate-100 flex items-center justify-end gap-3.5">
          {!isNew && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 bg-slate-100 text-slate-600 font-semibold rounded-xl text-sm hover:bg-slate-200 transition"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={!isFormValid}
            className={`px-6 py-2.5 font-bold rounded-xl text-sm transition shadow-md flex items-center gap-2 ${
              isFormValid
                ? "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 cursor-pointer"
                : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
            }`}
          >
            {isNew ? "Generate ID Card" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};
