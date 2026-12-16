"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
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
function Visual({ p, copy, className, eager }: { p: Project; copy: Copy; className: string; eager?: boolean }) {
  if (p.shot) {
    return (
      <div className={`overflow-hidden border-b border-line bg-elev ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.shot}
          alt={p.name}
          width={1200}
          height={750}
          loading={eager ? "eager" : "lazy"}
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
function Preview({ p, eager }: { p: Project; eager: boolean }) {
  const { t } = useApp();
  const copy = useCopy(p);
  return (
    <div
      key={p.id}
      id="project-preview"
      role="region"
      aria-label={p.name}
      className="swap-in overflow-hidden rounded-3xl border border-line bg-card"
    >
      <Visual p={p} copy={copy} eager={eager} className="aspect-[16/10]" />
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

const DESKTOP = "(min-width: 1024px)";

/** true on desktop widths; false on the server and on first paint. */
function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(DESKTOP);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
}

/** Hover must rest briefly before it swaps the preview, so crossing rows on the way to its buttons doesn't. */
const HOVER_INTENT_MS = 140;

function Row({
  p,
  i,
  open,
  desktop,
  onSelect,
  onHover,
  onHoverEnd,
}: {
  p: Project;
  i: number;
  open: boolean;
  desktop: boolean;
  onSelect: () => void;
  onHover: () => void;
  onHoverEnd: () => void;
}) {
  const { t } = useApp();
  const copy = useCopy(p);
  const ref = useRef<HTMLLIElement>(null);

  // Mobile: opening a row collapses the one above it; keep the tapped row in view.
  useEffect(() => {
    if (!open || desktop) return;
    const el = ref.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top < 72) el.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(raf);
  }, [open, desktop]);

  const a11y = desktop
    ? { "aria-current": open || undefined, "aria-controls": open ? "project-preview" : undefined }
    : { "aria-expanded": open, "aria-controls": open ? `project-${p.id}` : undefined };

  return (
    <li ref={ref} className="border-b border-line">
      <button
        type="button"
        {...a11y}
        onClick={onSelect}
        onMouseEnter={onHover}
        onMouseLeave={onHoverEnd}
        className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6"
      >
        <span className={`font-mono text-xs tabular-nums transition-colors ${open ? "text-lime" : "text-dim"}`}>
          {String(i + 1).padStart(2, "0")}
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
  const desktop = useIsDesktop();
  const [active, setActive] = useState<number | null>(0);
  const hoverTimer = useRef<number>(undefined);

  const cancelHover = () => window.clearTimeout(hoverTimer.current);
  useEffect(() => cancelHover, []);

  // Desktop always shows one project; a fully collapsed mobile list falls back to the first.
  const current = desktop ? (active ?? 0) : active;

  const select = (i: number) => {
    cancelHover();
    // Desktop: click / Enter selects. Mobile: tap toggles the accordion.
    setActive((a) => (!desktop && a === i ? null : i));
  };

  const hover = (i: number) => {
    if (!desktop) return;
    cancelHover();
    hoverTimer.current = window.setTimeout(() => setActive(i), HOVER_INTENT_MS);
  };

  return (
    <section id="work" className="relative mx-auto max-w-6xl -scroll-mt-16 px-4 py-24 sm:px-6 md:-scroll-mt-24 md:py-32">
      <SectionHeading title={t.work.title} accent={t.work.titleAccent} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
        <Reveal className="min-w-0">
          <ol className="border-t border-line" onMouseLeave={cancelHover}>
            {projects.map((p, i) => (
              <Row
                key={p.id}
                p={p}
                i={i}
                open={current === i}
                desktop={desktop}
                onSelect={() => select(i)}
                onHover={() => hover(i)}
                onHoverEnd={cancelHover}
              />
            ))}
          </ol>
        </Reveal>

        <div className="sticky top-28 hidden lg:block">
          <Preview p={projects[current ?? 0]} eager={desktop} />
        </div>
      </div>
    </section>
  );
}
