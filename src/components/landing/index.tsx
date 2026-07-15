import { LandingBackground } from "./background";
import { Navbar } from "./navbar";
import { Hero } from "./hero";

/**
 * ClinicSell design preview — a single hero section over the animated
 * liquid-glass background. This is an intentionally limited teaser, not the
 * full site.
 */
export function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip font-light text-white">
      <LandingBackground />
      <Navbar />
      <main className="flex flex-1 items-center">
        <Hero />
      </main>
      <footer className="reveal-up px-4 pb-6 text-center" style={{ animationDelay: "0.85s" }}>
        <p className="text-xs text-white/45">
          © {new Date().getFullYear()} ClinicSell · Design preview
        </p>
      </footer>
    </div>
  );
}
