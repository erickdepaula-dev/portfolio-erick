"use client";

import { useState } from "react";
import { projects, type Project, type ProjectArt } from "@/config/site";
import { useApp } from "./app-provider";
import { Reveal, SectionHeading } from "./fx";
import { ArrowUpRight, GitHub, Sparkle } from "./icons";

/** Little hand-made UI illustrations instead of screenshots. */
function Art({ kind }: { kind: ProjectArt }) {
  if (kind === "finance") {
    const bars = [38, 62, 45, 80, 56, 92, 70];
    return (
      <div className="flex h-full flex-col justify-between gap-2 p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-dim">Balance</p>
            <p className="font-display text-2xl font-extrabold">R$ 12.480<span className="text-dim">,00</span></p>
          </div>
          <span className="rounded-full bg-lime-soft px-2.5 py-1 font-mono text-[11px] text-lime">+18.4%</span>
        </div>
        <div className="flex flex-1 items-end gap-2">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-gradient-to-t from-lime/20 to-lime transition-all duration-500 group-hover:opacity-100"
              style={{ height: `${h}%`, opacity: i === bars.length - 2 ? 1 : 0.55 }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-line bg-black/30 px-3 py-2 text-xs text-muted">
          <Sparkle width={14} height={14} className="text-lime" /> AI: &quot;You spent 12% less on food this month.&quot;
        </div>
      </div>
    );
  }
  if (kind === "shopping") {
    const items = [
      { n: "Arroz 5kg", p: "27,90", done: true },
      
      { n: "Azeite", p: "34,90", done: false },
      
    ];
    return (
      <div className="flex h-full flex-col justify-between gap-2 p-4">
        <div className="space-y-1.5">
          {items.map((it) => (
            <div key={it.n} className="flex items-center gap-3 rounded-lg border border-line bg-black/30 px-3 py-1.5 text-sm">
              <span
                className={`grid h-4 w-4 place-items-center rounded-[5px] border ${
                  it.done ? "border-lime bg-lime text-bg" : "border-line-strong"
                }`}
              >
                {it.done && <span className="text-[10px] font-bold">✓</span>}
              </span>
              <span className={it.done ? "text-dim line-through" : ""}>{it.n}</span>
              <span className="ml-auto font-mono text-xs text-muted">R$ {it.p}</span>
            </div>
          ))}
        </div>
        <div>
          <div className="mb-1.5 flex justify-between font-mono text-[11px] text-muted">
            <span>R$ 103,29</span>
            <span>/ R$ 150,00</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[69%] rounded-full bg-lime" />
          </div>
        </div>
      </div>
    );
  }
  if (kind === "board") {
    const cols = [
      { t: "To do", c: 1 },
      { t: "Doing", c: 2 },
      { t: "Done", c: 1 },
    ];
    return (
      <div className="grid h-full grid-cols-3 gap-2 p-4">
        {cols.map((col, ci) => (
          <div key={col.t} className="flex flex-col gap-2 rounded-xl bg-black/30 p-2">
            <p className="px-1 font-mono text-[10px] uppercase tracking-widest text-dim">{col.t}</p>
            {Array.from({ length: col.c }).map((_, i) => (
              <div
                key={i}
                className={`rounded-lg border border-line bg-white/[0.04] p-2 transition duration-500 ${
                  ci === 1 && i === 0 ? "rotate-[-3deg] border-lime/60 shadow-[0_10px_30px_rgba(198,255,61,.15)] group-hover:rotate-0" : ""
                }`}
              >
                <div className={`mb-1.5 h-1.5 w-8 rounded-full ${ci === 2 ? "bg-lime/70" : "bg-white/20"}`} />
                <div className="h-1.5 w-full rounded-full bg-white/10" />
                <div className="mt-1 h-1.5 w-2/3 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }
  if (kind === "church") {
    const cells = [
      { x: 24, y: 30 },
      { x: 70, y: 22 },
      { x: 58, y: 70 },
    ];
    return (
      <div className="flex h-full gap-3 p-4">
        <div
          className="relative flex-1 overflow-hidden rounded-xl border border-line bg-black/30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <span className="absolute left-2 top-2 font-mono text-[10px] uppercase tracking-widest text-dim">≤ 3 km</span>
          <span className="absolute left-[58%] top-[70%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-lime/40 bg-lime/[0.05] transition duration-500 group-hover:scale-110" />
          {cells.map((c, i) => (
            <span
              key={i}
              className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${i === 2 ? "bg-lime shadow-[0_0_12px_rgba(198,255,61,.8)]" : "bg-lime/40"}`}
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
            />
          ))}
          <span className="absolute left-[46%] top-[58%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg ring-4 ring-fg/15" />
        </div>
        <div className="flex w-[48%] flex-col justify-center gap-1.5 font-mono text-[11px]">
          {[
            { t: "Visitante", d: "cadastrado", on: true },
            { t: "Célula Colinas", d: "1,2 km", on: true },
            { t: "WhatsApp → líder", d: "enviado", on: true },
            { t: "Membro", d: "em breve", on: false },
          ].map((s) => (
            <div key={s.t} className="flex items-center gap-2 rounded-lg border border-line bg-black/30 px-2.5 py-1.5">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.on ? "bg-lime" : "bg-dim"}`} />
              <span className="truncate text-fg/90">{s.t}</span>
              <span className="ml-auto hidden shrink-0 text-dim sm:inline">{s.d}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "pelada") {
    const teams = [
      { n: "Preto", c: "bg-neutral-900 ring-1 ring-white/30" },
      { n: "Azul", c: "bg-blue-500" },
      { n: "Verde", c: "bg-green-500" },
      { n: "Amarelo", c: "bg-yellow-400" },
    ];
    return (
      <div className="flex h-full flex-col justify-between gap-2 p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-widest text-dim">Sorteio · 19:00</p>
          <span className="rounded-full bg-lime-soft px-2.5 py-1 font-mono text-[11px] text-lime">Preto × Azul</span>
        </div>
        <div className="grid flex-1 grid-cols-4 gap-2">
          {teams.map((tm, ti) => (
            <div key={tm.n} className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-line bg-black/30 px-1 py-2">
              <span className={`h-3 w-3 rounded-full ${tm.c}`} />
              <span className="font-mono text-[10px] text-muted">{tm.n}</span>
              <div className="grid grid-cols-2 gap-1">
                {Array.from({ length: ti === 3 ? 4 : 6 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-white/30 transition duration-500 group-hover:bg-white/60"
                    style={{ transitionDelay: `${(ti * 6 + i) * 25}ms` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="font-mono text-[11px] text-muted">
          28/28 inscritos · <span className="text-dim">4 na espera</span>
        </p>
      </div>
    );
  }
  return null;
}

function Links({ p }: { p: Project }) {
  const { t } = useApp();
  return (
    <div className="flex flex-wrap gap-2">
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg transition hover:bg-lime"
        >
          {t.work.live} <ArrowUpRight width={16} height={16} />
        </a>
      )}
      {p.repo && (
        <a
          href={p.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm transition hover:border-fg"
        >
          <GitHub width={15} height={15} /> {t.work.code}
        </a>
      )}
    </div>
  );
}

function Stack({ p }: { p: Project }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {p.stack.map((s) => (
        <li key={s} className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}

function StatusTag({ p }: { p: Project }) {
  const { t } = useApp();
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-lime" />
      {t.work.status[p.status]}
    </span>
  );
}

function ArtFrame({ p, className }: { p: Project; className: string }) {
  return (
    <div
      className={`group relative overflow-hidden border-b border-line bg-[radial-gradient(circle_at_70%_0%,rgba(198,255,61,.08),transparent_60%)] ${className}`}
    >
      <Art kind={p.art} />
    </div>
  );
}

/** Desktop: sticky preview of the active project. */
function Preview({ p }: { p: Project }) {
  const { t } = useApp();
  const copy = t.work.projects[p.id as keyof typeof t.work.projects];
  return (
    <div key={p.id} className="work-fade overflow-hidden rounded-[28px] border border-line bg-card">
      <ArtFrame p={p} className="h-56" />
      <div className="space-y-4 p-6">
        <StatusTag p={p} />
        <div>
          <h3 className="font-display text-2xl font-extrabold tracking-tight">{p.name}</h3>
          <p className="mt-1 text-sm font-medium text-fg/90">{copy.tagline}</p>
        </div>
        <p className="text-sm leading-relaxed text-muted">{copy.desc}</p>
        <Stack p={p} />
        <Links p={p} />
      </div>
    </div>
  );
}

const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

export function Work() {
  const { t } = useApp();
  const [active, setActive] = useState<number | null>(0);
  const current = projects[active ?? 0];

  return (
    <section id="work" className="relative mx-auto max-w-6xl -scroll-mt-16 px-4 py-24 sm:px-6 md:-scroll-mt-24 md:py-24">
      <SectionHeading kicker={t.work.kicker} title={t.work.title} accent={t.work.titleAccent} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
        <Reveal className="min-w-0">
          <ol className="border-t border-line">
            {projects.map((p, i) => {
              const open = active === i;
              const copy = t.work.projects[p.id as keyof typeof t.work.projects];
              return (
                <li key={p.id} className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`project-${p.id}`}
                    onClick={() => setActive((a) => (a === i && !isDesktop() ? null : i))}
                    onMouseEnter={() => isDesktop() && setActive(i)}
                    onFocus={() => isDesktop() && setActive(i)}
                    className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6"
                  >
                    <span className={`font-mono text-xs transition ${open ? "text-lime" : "text-dim"}`}>
                      0{i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block font-display text-xl font-bold tracking-tight transition sm:text-2xl ${
                          open ? "text-fg" : "text-muted group-hover:text-fg"
                        }`}
                      >
                        {p.name}
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-dim">{copy.tagline}</span>
                    </span>
                    <span className="hidden shrink-0 sm:block">
                      <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted">
                        {t.work.status[p.status]}
                      </span>
                    </span>
                    <ArrowUpRight
                      width={20}
                      height={20}
                      className={`shrink-0 transition duration-300 ${
                        open ? "rotate-45 text-lime" : "text-dim group-hover:text-fg"
                      }`}
                    />
                  </button>

                  {/* Mobile / tablet: accordion details */}
                  {open && (
                    <div id={`project-${p.id}`} className="work-fade pb-6 lg:hidden">
                      <div className="overflow-hidden rounded-3xl border border-line bg-card">
                        <ArtFrame p={p} className="h-44" />
                        <div className="space-y-4 p-5">
                          <p className="text-sm leading-relaxed text-muted">{copy.desc}</p>
                          <Stack p={p} />
                          <Links p={p} />
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </Reveal>

        <div className="sticky top-28 hidden lg:block">
          <Preview p={current} />
        </div>
      </div>
    </section>
  );
}
