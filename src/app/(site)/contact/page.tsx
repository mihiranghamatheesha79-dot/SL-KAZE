import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE, SOCIALS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the SL KAZE Gaming Hub team — game requests, collabs and support.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div data-reveal className="relative overflow-hidden rounded-3xl border border-cyan-400/20 glass px-6 py-10 sm:px-10">
        <div className="grid-floor absolute inset-0 opacity-30" />
        <div className="relative">
          <p className="eyebrow">GET IN TOUCH</p>
          <h1 className="heading-display mt-3 text-3xl font-black text-white sm:text-5xl">
            Talk to the <span className="gradient-text">SL KAZE crew</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Request a game for the hub, report a broken link, or team up with us on gameplay and
            community projects. We read every message.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div data-reveal className="glass rounded-2xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="SEND A MESSAGE"
            title={
              <>
                Drop us a <span className="neon-text">signal</span>
              </>
            }
            className="mb-6"
          />
          <div className="-mt-2">
            <ContactForm />
          </div>
        </div>

        <div className="space-y-4">
          <div data-reveal className="rounded-2xl glass p-5">
            <p className="eyebrow">DIRECT LINES</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3 text-slate-300">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-cyan-400/12 text-cyan-300">
                  <Icon name="mail" size={17} />
                </span>
                {SITE.email}
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-400/12 text-violet-300">
                  <Icon name="users" size={17} />
                </span>
                {SITE.location}
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-400/12 text-emerald-300">
                  <Icon name="clock" size={17} />
                </span>
                Replies within 24–48 hours
              </li>
            </ul>
          </div>

          <div data-reveal className="rounded-2xl glass p-5">
            <p className="eyebrow">SOCIAL CHANNELS</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target={social.key === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  <Icon name={social.icon} size={16} />
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div data-reveal className="rounded-2xl border border-cyan-400/25 p-5" style={{ background: "linear-gradient(150deg, rgba(20,40,74,0.85), rgba(18,10,36,0.9))" }}>
            <div className="flex items-center gap-2 text-cyan-200">
              <Icon name="shield" size={18} />
              <p className="ui-font text-[0.6rem] tracking-[0.22em]">PRIVACY FIRST</p>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Your message is stored securely in the hub database and only visible to the site owner
              in the admin dashboard.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
