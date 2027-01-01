import type { ReactNode } from "react";
import { BootScreen } from "@/components/effects/BootScreen";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { PageShell } from "@/components/effects/PageShell";
import { Particles } from "@/components/effects/Particles";
import { RevealObserver } from "@/components/effects/RevealObserver";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <BootScreen />
      <Particles />
      <CursorGlow />
      <RevealObserver />
      <Header />
      <div className="relative z-10 pt-16 sm:pt-[74px]">
        <PageShell>{children}</PageShell>
        <Footer />
      </div>
    </>
  );
}
