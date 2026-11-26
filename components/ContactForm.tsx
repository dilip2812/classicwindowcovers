"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    subject: "Trade Account & Pricing Inquiry",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      setSubmittedTicket(result.ticketId || "CW-SENT");
    } catch (err: any) {
      setErrorMessage(err.message || "An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedTicket) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-10 text-center shadow-[0_4px_24px_rgba(11,29,51,0.06)]">
        <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5 border border-emerald-200">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h4 className="text-2xl font-bold text-[#0B1D33] tracking-tight mb-2">
          Inquiry Successfully Transmitted
        </h4>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mb-5 leading-relaxed font-normal">
          Your message has been assigned a tracking reference and routed directly to our Buford facility trade desk.
        </p>
        <div className="inline-block px-4 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-[#0B1D33] font-mono mb-6">
          Tracking Ticket: <strong className="text-[#1B365D]">{submittedTicket}</strong>
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              setSubmittedTicket(null);
              setFormData({
                fullName: "",
                email: "",
                phone: "",
                company: "",
                subject: "Trade Account & Pricing Inquiry",
                message: "",
              });
            }}
            className="text-xs font-semibold text-[#1B365D] hover:text-[#0B1D33] underline uppercase tracking-wider"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-9 shadow-[0_4px_24px_rgba(11,29,51,0.06)] space-y-5"
    >
      <div className="border-b border-slate-100 pb-5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#C49E55] block mb-1">
          Trade Communication Desk
        </span>
        <h3 className="text-2xl font-bold text-[#0B1D33] tracking-tight">
          Direct Facility Message
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Standard factory response time: Within 1 business day.
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] transition-all bg-slate-50/50"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Company / Trade Name
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Window Design Studio"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] transition-all bg-slate-50/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="dealer@company.com"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] transition-all bg-slate-50/50"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(770) 555-0123"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] transition-all bg-slate-50/50"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
          Inquiry Department
        </label>
        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/50 focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] transition-all"
        >
          <option value="Trade Account & Pricing Inquiry">Trade Account & Pricing Inquiry</option>
          <option value="The Savannah Hardwood Specification">The Savannah Hardwood Specification</option>
          <option value="The Charleston Hybrid Specification">The Charleston Hybrid Specification</option>
          <option value="Order Status / Tracking Question">Order Status / Tracking Question</option>
          <option value="Factory Visit or Sample Request">Factory Visit or Sample Request</option>
          <option value="General Customer Service">General Customer Service</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
          Message Details *
        </label>
        <textarea
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Include details regarding window openings, order references, or dealer onboarding requirements..."
          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1B365D] focus:ring-1 focus:ring-[#1B365D] transition-all bg-slate-50/50"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#0B1D33] text-white hover:bg-[#1B365D] font-semibold text-xs uppercase tracking-wider transition-all duration-200 disabled:opacity-50 shadow-sm"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#D8B572]" />
              <span>Transmitting...</span>
            </>
          ) : (
            <>
              <span>Send Message to Customer Service</span>
              <Send className="w-4 h-4 text-[#D8B572]" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
