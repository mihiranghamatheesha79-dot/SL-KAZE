import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="relative grid min-h-[80vh] place-items-center overflow-hidden px-4 py-20">
      <div className="grid-floor absolute inset-0 opacity-30" />
      <div className="relative text-center">
        <Logo size={52} compact className="mx-auto" />
        <p className="audiowide-text mt-8 text-sm tracking-[0.4em]">ERROR 404</p>
        <h1 className="heading-display mt-3 text-4xl font-black text-white sm:text-6xl">
          <span className="gradient-text">LOST</span> IN THE
          <br />
          <span className="neon-text">ARENA</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-400">
          This page doesn&apos;t exist in the SL KAZE Gaming Hub. Head back to the catalog and keep
          playing.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/games" className="btn btn-primary">
            <Icon name="gamepad" size={15} />
            Browse games
          </Link>
          <Link href="/" className="btn btn-ghost">
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
