"use client";

import React, { useState } from "react";
import {
  Building2,
  User,
  ShieldCheck,
  CheckCircle2,
  FileDown,
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertCircle,
  FileText,
  BadgeCheck,
} from "lucide-react";

export default function DealerApplicationForm() {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    // Step 1: Business Details
    companyName: "",
    dba: "",
    businessType: "Window Covering Retailer",
    yearsInBusiness: "3-5 years",
    resaleTaxId: "",
    // Step 2: Contact Person
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "GA",
    zip: "",
    // Step 3: Trade Profile
    estimatedVolume: "5 - 15 Openings/Month",
    currentSupplier: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.companyName) {
        setErrorMessage("Please enter your Company Name to continue.");
        return;
      }
    } else if (step === 2) {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
        setErrorMessage("Please complete all required contact fields.");
        return;
      }
    }
    setErrorMessage(null);
    setStep(step + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/dealer-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Failed to submit application.");
      }

      setSubmittedRef(result.referenceId || "DLR-COMPLETED");
    } catch (err: any) {
      setErrorMessage(err.message || "An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-[0_4px_24px_rgba(11,29,51,0.06)]">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5 border border-emerald-200">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <span className="text-xs font-bold uppercase tracking-wider text-[#C49E55] block mb-2">
          Registration Successfully Logged
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1D33] tracking-tight mb-2">
          Dealer Application Submitted
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-normal">
          Your wholesale credentials have been transmitted to our Southeast dealer desk in Buford, Georgia.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-left mb-6 space-y-2.5 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Tracking Reference:</span>
            <span className="font-extrabold font-mono text-[#0B1D33]">{submittedRef}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Applicant:</span>
            <span className="font-semibold text-slate-800">{formData.companyName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Assigned Territory Desk:</span>
            <span className="text-slate-800 font-medium">Southeast Trade Operations</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Verification Turnaround:</span>
            <span className="text-emerald-700 font-bold">1 Business Day</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/assets/docs/CLASWIN-0019-Dealer-App-form_Editable.pdf"
            download
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs uppercase tracking-wider transition-colors"
          >
            <FileDown className="w-4 h-4 text-slate-600" />
            <span>Download PDF Copy</span>
          </a>
          <a
            href="tel:18008081294"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1D33] text-white hover:bg-[#1B365D] font-semibold text-xs uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>Call Customer Service</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_24px_rgba(11,29,51,0.06)] overflow-hidden max-w-3xl mx-auto">
      {/* Top Header */}
      <div className="bg-[#0B1D33] text-white p-6 sm:p-8 border-b border-[#1B365D]/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-[at_top_right] from-[#1B365D] via-transparent to-transparent opacity-60 pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#D8B572] text-[11px] font-semibold uppercase tracking-wider border border-white/15 mb-2">
              <BadgeCheck className="w-3.5 h-3.5" />
              Direct-to-the-Trade Registration
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Authorized Wholesale Dealer Application
            </h3>
          </div>
          <a
            href="/assets/docs/CLASWIN-0019-Dealer-App-form_Editable.pdf"
            download
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-medium self-start sm:self-auto transition-colors border border-white/10"
          >
            <FileDown className="w-3.5 h-3.5 text-[#D8B572]" />
            <span>Prefer PDF?</span>
          </a>
        </div>

        {/* Stepper with progress bar */}
        <div className="relative z-10 grid grid-cols-3 gap-3 pt-2 text-xs">
          <div className={`pb-2 border-b-2 transition-all ${step >= 1 ? "border-[#C49E55] text-white font-bold" : "border-white/20 text-white/50"}`}>
            01. Business Info
          </div>
          <div className={`pb-2 border-b-2 transition-all ${step >= 2 ? "border-[#C49E55] text-white font-bold" : "border-white/20 text-white/50"}`}>
            02. Contact Person
          </div>
          <div className={`pb-2 border-b-2 transition-all ${step >= 3 ? "border-[#C49E55] text-white font-bold" : "border-white/20 text-white/50"}`}>
            03. Trade Profile
          </div>
        </div>
      </div>

      {/* Form Area */}
      <div className="p-6 sm:p-10">
        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* STEP 1: BUSINESS DETAILS */}
        {step === 1 && (
          <form onSubmit={handleNext} className="space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-100 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#1B365D]" />
              Company Legal Information
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Legal Company Name *
                </label>
                <input
                  type="text"
                  name="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Apex Window Treatments LLC"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] transition-all bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  DBA (Doing Business As)
                </label>
                <input
                  type="text"
                  name="dba"
                  value={formData.dba}
                  onChange={handleChange}
                  placeholder="Operating brand name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] transition-all bg-slate-50/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Business Entity
                </label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/50 focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D]"
                >
                  <option value="Window Covering Retailer">Retailer / Showroom</option>
                  <option value="Interior Designer">Interior Design Studio</option>
                  <option value="Window Treatment Installer">Mobile Dealer / Installer</option>
                  <option value="General Contractor">Contractor / Builder</option>
                  <option value="Architectural Specifier">Architectural Specifier</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Years Operating
                </label>
                <select
                  name="yearsInBusiness"
                  value={formData.yearsInBusiness}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/50 focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D]"
                >
                  <option value="Under 1 year">Under 1 year</option>
                  <option value="1 - 3 years">1 – 3 years</option>
                  <option value="3 - 5 years">3 – 5 years</option>
                  <option value="5 - 10 years">5 – 10 years</option>
                  <option value="10+ years">10+ years established</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Resale / Tax ID #
                </label>
                <input
                  type="text"
                  name="resaleTaxId"
                  value={formData.resaleTaxId}
                  onChange={handleChange}
                  placeholder="State resale cert"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1D33] text-white hover:bg-[#1B365D] font-semibold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm"
              >
                <span>Continue to Contact</span>
                <ArrowRight className="w-4 h-4 text-[#D8B572]" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: CONTACT DETAILS */}
        {step === 2 && (
          <form onSubmit={handleNext} className="space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-100 flex items-center gap-2">
              <User className="w-4 h-4 text-[#1B365D]" />
              Primary Contact & Showroom Address
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Business Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contact@company.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Direct Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(770) 555-0100"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Showroom / Office Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Suite, Street Address"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  ZIP Code
                </label>
                <input
                  type="text"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-slate-600 hover:text-[#0B1D33] text-xs font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B1D33] text-white hover:bg-[#1B365D] font-semibold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm"
              >
                <span>Continue to Trade Profile</span>
                <ArrowRight className="w-4 h-4 text-[#D8B572]" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: TRADE PROFILE */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1B365D]" />
              Trade Volume & Operational Specifications
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Estimated Monthly Shutter Openings
                </label>
                <select
                  name="estimatedVolume"
                  value={formData.estimatedVolume}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/50 focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D]"
                >
                  <option value="1 - 5 Openings/Month">1 – 5 Openings / month</option>
                  <option value="5 - 15 Openings/Month">5 – 15 Openings / month</option>
                  <option value="15 - 30 Openings/Month">15 – 30 Openings / month</option>
                  <option value="30+ Openings/Month">30+ Openings / month (High Volume)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Current Shutter Brand / Supplier
                </label>
                <input
                  type="text"
                  name="currentSupplier"
                  value={formData.currentSupplier}
                  onChange={handleChange}
                  placeholder="e.g. Norman, Hunter Douglas, Graber"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Special Trade Notes or Sample Requests
              </label>
              <textarea
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Include details regarding upcoming project deadlines or specific sample corner kits needed..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] bg-slate-50/50"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              By submitting, you certify that your organization sells custom window coverings to end clients. Classic Window Coverings maintains a strict wholesale-only distribution model.
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-slate-600 hover:text-[#0B1D33] text-xs font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[#0B1D33] hover:bg-[#1B365D] text-white font-semibold text-xs uppercase tracking-wider transition-all duration-200 disabled:opacity-50 shadow-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#D8B572]" />
                    <span>Transmitting Application...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Dealer Application</span>
                    <ArrowRight className="w-4 h-4 text-[#D8B572]" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
