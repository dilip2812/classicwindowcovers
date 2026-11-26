import React from "react";
import { FileText, FileDown, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface SpecSheetCardProps {
  title: string;
  category: string;
  description: string;
  fileName: string;
  fileSize: string;
  downloadUrl: string;
  isFillable?: boolean;
}

export default function SpecSheetCard({
  title,
  category,
  description,
  fileName,
  fileSize,
  downloadUrl,
  isFillable = false,
}: SpecSheetCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-[0_2px_12px_rgba(11,29,51,0.04)] hover:shadow-[0_12px_28px_rgba(11,29,51,0.08)] hover:border-[#1B365D]/40 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Top Header Badge Row */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
              {category}
            </span>
            {isFillable && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Fillable PDF
              </span>
            )}
          </div>

          <span className="text-[11px] font-mono font-medium text-slate-400">
            {fileSize}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-[#0B1D33] tracking-tight group-hover:text-[#1B365D] transition-colors duration-200 mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-600 leading-relaxed mb-6 font-normal">
          {description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <div className="w-6 h-6 rounded bg-red-50 text-red-600 flex items-center justify-center font-bold text-[9px] shrink-0 border border-red-200">
            PDF
          </div>
          <span className="truncate max-w-[170px] text-slate-600 font-medium text-[11px]">{fileName}</span>
        </div>

        <a
          href={downloadUrl}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1D33] hover:bg-[#1B365D] text-white text-xs font-semibold tracking-wide transition-all duration-200 shrink-0 shadow-sm hover:shadow"
        >
          <FileDown className="w-3.5 h-3.5 text-[#D8B572]" />
          <span>Download PDF</span>
        </a>
      </div>
    </div>
  );
}
