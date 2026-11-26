import React from "react";
import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Printer,
  Mail,
  Clock,
  ShieldCheck,
  Building2,
  Sparkles,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us & Factory Plant | Buford, Georgia",
  description:
    "Contact Classic Window Coverings customer service or visit our manufacturing plant in Buford, GA. Toll-free 1-800-808-1294, Mon-Fri 8am-4:30pm EST.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      {/* HERO */}
      <section className="relative bg-[#0B1D33] text-white py-16 sm:py-24 text-center border-b border-[#1B365D]/40 overflow-hidden">
        <div className="absolute inset-0 bg-radial-[at_top_center] from-[#1B365D] via-transparent to-transparent opacity-60 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D8B572] text-xs font-semibold uppercase tracking-wider backdrop-blur-sm border border-white/15">
            <Sparkles className="w-3.5 h-3.5" />
            Manufacturing Headquarters
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Contact Classic Window Coverings
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Have questions regarding custom shutter specifications, becoming an authorized dealer, or touring our Buford plant? Our team is at your service.
          </p>
        </div>
      </section>

      {/* CONTACT INFO & FORM SPLIT */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Plant Details & Direct Contacts (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-9 shadow-[0_4px_24px_rgba(11,29,51,0.06)] space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C49E55] block mb-1">
                    Facility Location
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#0B1D33]">
                    Buford, Georgia
                  </h3>
                </div>

                <div className="space-y-4 text-xs text-slate-700">
                  <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <MapPin className="w-5 h-5 text-[#C49E55] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0B1D33] text-sm">Physical Address</p>
                      <p className="mt-0.5 leading-relaxed text-slate-600">
                        4837 Newton Terrace<br />
                        Buford, GA 30518
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <Phone className="w-5 h-5 text-[#C49E55] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0B1D33] text-sm">Telephone</p>
                      <p className="mt-0.5 text-slate-600">
                        Toll Free:{" "}
                        <a href="tel:18008081294" className="font-bold text-[#0B1D33] hover:text-[#1B365D] underline">
                          1-800-808-1294
                        </a>
                      </p>
                      <p className="text-slate-500 mt-0.5">Local / Alt: (770) 886-0475</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <Printer className="w-5 h-5 text-[#C49E55] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0B1D33] text-sm">Fax Order Desk</p>
                      <p className="mt-0.5 text-slate-600 font-mono">770-886-0475</p>
                      <p className="text-[11px] text-slate-400">Dedicated 24/7 order receiving</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <Mail className="w-5 h-5 text-[#C49E55] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0B1D33] text-sm">Electronic Mail</p>
                      <a
                        href="mailto:info@ClassicWindowCoverings.com"
                        className="font-medium text-[#1B365D] hover:underline"
                      >
                        info@ClassicWindowCoverings.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <Clock className="w-5 h-5 text-[#C49E55] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0B1D33] text-sm">Customer Service Hours</p>
                      <p className="mt-0.5 text-slate-600 font-medium">
                        Monday – Friday: 8:00 AM to 4:30 PM EST
                      </p>
                      <p className="text-[11px] text-slate-400">Closed major national holidays</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trade Note Box */}
              <div className="p-6 rounded-2xl bg-[#0B1D33] text-white space-y-2 border border-[#1B365D]/60 shadow-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-[at_top_right] from-[#1B365D] via-transparent to-transparent opacity-60 pointer-events-none" />
                <span className="relative z-10 text-[11px] font-bold uppercase tracking-wider text-[#D8B572] block">
                  Trade Partner Verification
                </span>
                <p className="relative z-10 text-xs text-slate-300 leading-relaxed">
                  Classic Window Coverings sells strictly to wholesale accounts (dealers, designers, retailers, contractors). If you are a homeowner seeking custom shutters, please contact us and we will connect you with a verified authorized dealer in your local market.
                </p>
              </div>
            </div>

            {/* Right: Form (7 cols) */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
