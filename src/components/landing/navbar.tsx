import { HeartPulse } from "lucide-react";
import { GlassPanel } from "./glass";

/**
 * Minimal navbar for the design preview: brand mark only.
 * (No navigation links or call-to-action in this demo.)
 */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <GlassPanel
        distort
        className="reveal-down mx-auto max-w-6xl rounded-2xl"
        contentClassName="flex items-center justify-between gap-4 px-4 py-3 sm:px-6"
        tint="bg-white/10"
      >
        <span
          className="flex items-center gap-2.5 text-white"
          aria-label="ClinicSell"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/30 ring-1 ring-white/30">
            <HeartPulse className="h-5 w-5 text-teal-200" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Clinic<span className="text-teal-300">Sell</span>
          </span>
        </span>

        <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
          Design Preview
        </span>
      </GlassPanel>
    </header>
  );
}
