"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState<"idle" | "checking" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("checking");
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Unable to sign in.");
      window.location.reload();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-12">
      <div className="grid-floor absolute inset-0 opacity-30" />
      <div className="noise-overlay absolute inset-0" />
      <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[110px]" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <Logo className="justify-center" />
          <p className="eyebrow mt-5">OWNER CONSOLE</p>
        </div>

        <div className="glass-strong rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
              <Icon name="lock" size={20} />
            </span>
            <div>
              <h1 className="heading-game text-lg text-white">Owner access only</h1>
              <p className="text-xs text-slate-400">Enter the admin password to continue</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-password" className="label">
                Admin password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="field pr-11"
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow((value) => !value)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  <Icon name="eye" size={17} />
                </button>
              </div>
            </div>

            {status === "error" && (
              <p className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-xs text-rose-300">
                <Icon name="alert" size={15} />
                {error}
              </p>
            )}

            <button type="submit" disabled={status === "checking"} className="btn btn-primary w-full">
              {status === "checking" ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#021018]/40 border-t-[#021018]" />
                  Verifying
                </>
              ) : (
                <>
                  <Icon name="shield" size={15} />
                  Unlock dashboard
                </>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-[0.68rem] leading-relaxed text-slate-500">
            Sessions are signed, HTTP-only and expire after 7 days. The password is stored in the
            <span className="mx-1 rounded bg-white/5 px-1 py-0.5 text-slate-400">OWNER_PASSWORD</span>
            environment variable.
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="ui-font inline-flex items-center gap-1.5 text-[0.6rem] tracking-[0.22em] text-slate-500 transition hover:text-cyan-300">
            <Icon name="arrow-right" size={12} className="rotate-180" />
            BACK TO THE HUB
          </Link>
        </div>
      </div>
    </main>
  );
}
