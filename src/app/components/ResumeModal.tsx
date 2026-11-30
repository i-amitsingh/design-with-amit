import React from "react";
import { X, Download, ExternalLink, CalendarDays } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[250] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl h-[92vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800 flex flex-col transition-colors duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/90 dark:bg-gray-950/90 shrink-0">
          <div className="flex items-center gap-3">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
                Amit Singh — Resume (PDF)
              </h2>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">Technical Product Manager</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Open Fullscreen in New Tab */}
            <a
              href="/Amit_Singh_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-2xs"
            >
              <ExternalLink size={13} />
              <span className="hidden sm:inline">New Tab</span>
            </a>

            {/* Direct Download Button */}
            <a
              href="/Amit_Singh_Resume.pdf"
              download="Amit_Singh_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1e60ff] hover:bg-blue-600 rounded-lg shadow-sm transition-all cursor-pointer"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </a>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-800 rounded-lg transition-colors ml-1 cursor-pointer"
              aria-label="Close resume viewer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 w-full h-full bg-gray-100 dark:bg-gray-950 relative overflow-hidden">
          <iframe
            src="/Amit_Singh_Resume.pdf#toolbar=1&navpanes=0&view=FitH"
            title="Amit Singh Resume PDF"
            className="w-full h-full border-0"
          />
        </div>

        {/* Modal Bottom Status Bar */}
        <div className="px-5 py-2.5 bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 shrink-0">
          <span className="hidden sm:inline">Press <kbd className="px-1.5 py-0.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-[10px] font-mono text-gray-700 dark:text-gray-300">ESC</kbd> to exit</span>
          <div className="flex items-center gap-3 ml-auto">
            <a 
              href="https://cal.com/iamit7245/15min" 
              target="_blank" 
              rel="noreferrer"
              className="font-medium text-[#1e60ff] dark:text-blue-400 hover:underline inline-flex items-center gap-1 text-xs"
            >
              <CalendarDays size={12} />
              Schedule 15-min Chat
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
