"use client";

import { useEffect } from "react";
import { TransitionLink } from "@/components/layout/PageTransition";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Runtime error boundary caught:", error);
  }, [error]);

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-center items-start px-6 md:px-12 bg-black overflow-hidden selection:bg-brand-purple/30 selection:text-white">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-3xl w-full relative z-10 flex flex-col items-start text-left mt-16 md:mt-20">
        <div className="mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-brand-purple-light uppercase border border-brand-purple/40 px-3.5 py-1 rounded-full bg-surface/80 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple-light animate-pulse" />
            SYS.ERR // 0x500_RUNTIME_EXCEPTION
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white leading-none mb-3 notranslate" translate="no">
          SYSTEM INTERRUPT
        </h1>

        <div className="font-mono text-sm md:text-base text-zinc-400 tracking-wider uppercase mb-5">
          UNEXPECTED CLIENT RUNTIME EXCEPTION
        </div>

        <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed max-w-xl mb-8">
          An unexpected error occurred while rendering this view. You can retry the operation or return to the main portfolio.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={reset}
            className="px-8 py-3.5 rounded-full bg-brand-purple hover:bg-brand-purple-light text-white text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-brand-purple/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw size={16} />
            <span>Retry View</span>
          </button>
          <TransitionLink
            href="/"
            className="px-8 py-3.5 rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 text-white text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2"
          >
            <ArrowLeft size={16} />
            <span>Return to Headquarters</span>
          </TransitionLink>
        </div>

        {error.digest && (
          <div className="mt-10 pt-4 border-t border-white/10 w-full text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            DIGEST: {error.digest}
          </div>
        )}
      </div>
    </div>
  );
}
