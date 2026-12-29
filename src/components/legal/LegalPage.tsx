import type { ReactNode } from "react";
import { CONTACT_EMAIL } from "@/data/qbi";
import circle from "@/assets/qbi-circle-white.png.asset.json";

export type LegalSection = { id: string; title: string; body: ReactNode };

type Props = { title: string; updated: string; intro: ReactNode; sections: LegalSection[]; current: "privacy" | "legal" };

export const Mail = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline underline-offset-4 hover:text-accent">
    {CONTACT_EMAIL}
  </a>
);

export const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="text-white underline underline-offset-4 hover:text-accent">
    {children}
  </a>
);

/** Shared layout of studio.qbirecords.com/privacy and /legal. */
export const LegalPage = ({ title, updated, intro, sections, current }: Props) => (
  <div className="music-studio min-h-screen bg-background text-foreground">
    <header className="border-b border-white/10 px-5 py-5 sm:px-8">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <a href="/" aria-label="Custom beat studio by QBI! Records — home" className="shrink-0">
          <img src={circle.url} alt="" className="h-10 w-10" />
        </a>
        <a href="/" className="text-[11px] uppercase tracking-[0.22em] text-white/70 hover:text-white">
          ← Back to the studio
        </a>
      </div>
    </header>

    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">Custom beat studio by QBI! Records</p>
      <h1 className="display mt-5 text-5xl text-white sm:text-7xl">{title}</h1>
      <p className="mt-5 text-sm text-[#a1a1aa]">Last updated: {updated}</p>
      <div className="legal-text mt-8 max-w-3xl">{intro}</div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="self-start lg:sticky lg:top-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/60">On this page</p>
          <ol className="mt-4 grid gap-2">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-sm text-[#a1a1aa] hover:text-white">
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <main className="max-w-3xl">
          {/* The div keeps the studio page's "main > section" spacing out of here. */}
          <div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-8 border-t border-white/10 py-9 first:border-t-0 first:pt-0">
              <h2 className="text-xl text-white sm:text-2xl">
                {i + 1}. {s.title}
              </h2>
              <div className="legal-text mt-4">{s.body}</div>
            </section>
          ))}
          </div>
        </main>
      </div>
    </div>

    <footer className="border-t border-white/10 px-5 py-6 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-xs text-[#a1a1aa]">
        <p>© {Math.max(2027, new Date().getFullYear())} QBI! Records. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="/privacy/" aria-current={current === "privacy" ? "page" : undefined} className="hover:text-white">Privacy</a>
          <a href="/legal/" aria-current={current === "legal" ? "page" : undefined} className="hover:text-white">Legal</a>
        </div>
      </div>
    </footer>
  </div>
);
