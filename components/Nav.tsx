"use client";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
            </svg>
          </div>
          <span className="text-slate-900 font-semibold text-lg tracking-tight">ForecastIQ</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">How it works</a>
          <a href="#calculator" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Try it free</a>
          <a href="#pricing" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Pricing</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm text-slate-600 hover:text-slate-900 transition-colors px-3 py-1.5">Log in</button>
          <a href="#calculator">
            <button className="text-sm bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Get started free
            </button>
          </a>
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 flex flex-col gap-4">
          <a href="#features" className="text-sm text-slate-600" onClick={() => setOpen(false)}>Features</a>
          <a href="#how-it-works" className="text-sm text-slate-600" onClick={() => setOpen(false)}>How it works</a>
          <a href="#calculator" className="text-sm text-slate-600" onClick={() => setOpen(false)}>Try it free</a>
          <a href="#pricing" className="text-sm text-slate-600" onClick={() => setOpen(false)}>Pricing</a>
          <a href="#calculator">
            <button className="w-full text-sm bg-violet-600 text-white px-4 py-2 rounded-lg font-medium">
              Get started free
            </button>
          </a>
        </div>
      )}
    </nav>
  );
}
