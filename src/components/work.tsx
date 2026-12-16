"use client";

import { useState } from "react";
import { projects, type Project } from "@/config/site";
import { useApp } from "./app-provider";
import { Reveal, SectionHeading } from "./fx";
import { ArrowUpRight, GitHub } from "./icons";

type Copy = { tagline: string; desc: string; highlights?: string[] };

function useCopy(p: Project): Copy {
  const { t } = useApp();
  return t.work.projects[p.id as keyof typeof t.work.projects];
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
          className="press inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg transition hover:bg-lime"
        >
          {t.work.live} <ArrowUpRight width={16} height={16} />
        </a>
      )}
      {p.repo && (
        <a
          href={p.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="press inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm transition hover:border-fg"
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

/** A real screenshot when there is one; otherwise the project's highlights, never a fake UI. */
function Visual({ p, copy, className }: { p: Project; copy: Copy; className: string }) {
  if (p.shot) {
    return (
      <div className={`overflow-hidden border-b border-line bg-elev ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.shot}
          alt={p.name}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div
      className={`flex flex-col justify-center border-b border-line bg-[radial-gradient(circle_at_80%_0%,rgba(198,255,61,.09),transparent_55%)] p-6 sm:p-8 ${className}`}
    >
      <ul className="space-y-3 font-display text-lg font-bold leading-snug text-fg/90 sm:text-xl">
        {copy.highlights?.map((h) => (
          <li key={h} className="flex gap-3">
            <span aria-hidden className="text-lime">+</span>
            {h}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Desktop: sticky preview of the active project. */
function Preview({ p }: { p: Project }) {
  const { t } = useApp();
  const copy = useCopy(p);
  return (
    <div key={p.id} className="swap-in overflow-hidden rounded-3xl border border-line bg-card">
      <Visual p={p} copy={copy} className="aspect-[16/10]" />
      <div className="space-y-4 p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-dim">{t.work.status[p.status]}</p>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight">{p.name}</h3>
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

function Row({
  p,
  i,
  open,
  onSelect,
}: {
  p: Project;
  i: number;
  open: boolean;
  onSelect: (desktopHover: boolean) => void;
}) {
  const { t } = useApp();
  const copy = useCopy(p);
  return (
    <li className="border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`project-${p.id}`}
        onClick={() => onSelect(false)}
        onMouseEnter={() => onSelect(true)}
        onFocus={() => onSelect(true)}
        className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6"
      >
        <span className={`font-mono text-xs tabular-nums transition-colors ${open ? "text-lime" : "text-dim"}`}>
          0{i + 1}
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block font-display text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
              open ? "text-fg" : "text-muted group-hover:text-fg"
            }`}
          >
            {p.name}
          </span>
          <span className="mt-0.5 block truncate text-sm text-dim">{copy.tagline}</span>
        </span>
        <span className="hidden shrink-0 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted sm:block">
          {t.work.status[p.status]}
        </span>
        <ArrowUpRight
          width={20}
          height={20}
          className={`shrink-0 transition-[transform,color] duration-200 ease-[var(--ease-out)] ${
            open ? "rotate-45 text-lime" : "text-dim group-hover:text-fg"
          }`}
        />
      </button>

      {/* Mobile / tablet: accordion details */}
      {open && (
        <div id={`project-${p.id}`} className="swap-in pb-6 lg:hidden">
          <div className="overflow-hidden rounded-3xl border border-line bg-card">
            <Visual p={p} copy={copy} className="aspect-[16/10]" />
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
}

export function Work() {
  const { t } = useApp();
  const [active, setActive] = useState<number | null>(0);

  const select = (i: number, desktopHover: boolean) => {
    if (desktopHover) {
      if (isDesktop()) setActive(i);
      return;
    }
    // Click: on desktop it just selects; on mobile it toggles the accordion.
    setActive((a) => (a === i && !isDesktop() ? null : i));
  };

  return (
    <section id="work" className="relative mx-auto max-w-6xl -scroll-mt-16 px-4 py-24 sm:px-6 md:-scroll-mt-24 md:py-24">
      <SectionHeading title={t.work.title} accent={t.work.titleAccent} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
        <Reveal className="min-w-0">
          <ol className="border-t border-line">
            {projects.map((p, i) => (
              <Row key={p.id} p={p} i={i} open={active === i} onSelect={(hover) => select(i, hover)} />
            ))}
          </ol>
        </Reveal>

        <div className="sticky top-28 hidden lg:block">
          <Preview p={projects[active ?? 0]} />
        </div>
      </div>
    </section>
  );
}
