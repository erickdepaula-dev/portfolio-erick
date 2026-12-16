"use client";

import { Fragment, useEffect, useRef } from "react";
import { siteConfig, techStack } from "@/config/site";
import { scrollToId, useApp } from "./app-provider";
import { ArrowDown, ArrowUpRight } from "./icons";

/** Positions (in % of the stage) + parallax depth for each floating tech icon. */
const orbit = [
  { x: 6, y: 14, d: 1.4, s: 1 },
  { x: 78, y: 4, d: 0.8, s: 1.1 },
  { x: 92, y: 36, d: 1.6, s: 0.9 },
  { x: -2, y: 52, d: 0.6, s: 1.15 },
  { x: 86, y: 70, d: 1.2, s: 1 },
  { x: 14, y: 86, d: 1.8, s: 0.85 },
  { x: 46, y: -4, d: 1.0, s: 0.8 },
  { x: 30, y: 92, d: 0.7, s: 0.95 },
  { x: 30, y: 2, d: 2.0, s: 0.75 },
];

function Avatar() {
  if (siteConfig.avatar) {
    return (
      <div className="relative z-10 grid h-full w-full place-items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.avatar}
          alt={siteConfig.name}
          width={640}
          height={640}
          fetchPriority="high"
          className="aspect-square w-[78%] rounded-full object-cover shadow-[0_40px_80px_rgba(0,0,0,.55)] ring-1 ring-white/10"
        />
      </div>
    );
  }
  // Placeholder until the real memoji arrives
  return (
    <div className="relative z-10 grid h-full w-full place-items-center">
      <div
        className="relative grid aspect-square w-[78%] place-items-center rounded-full"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #3a3a40 0%, #1c1c20 38%, #0e0e10 72%), #111",
          boxShadow:
            "inset -18px -24px 60px rgba(0,0,0,.7), inset 14px 16px 40px rgba(255,255,255,.06), 0 40px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.06)",
        }}
      >
        <span className="font-display text-[clamp(64px,11vw,132px)] font-extrabold tracking-tighter text-fg">
          E<span className="text-lime">P</span>
        </span>
        <span
          className="absolute left-[22%] top-[14%] h-[18%] w-[30%] rotate-[-25deg] rounded-full bg-white/10 blur-md"
          aria-hidden
        />
      </div>
    </div>
  );
}

/** One title word; words enter in sequence like the Linear hero (see .lx-enter in globals.css). */
function Word({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <span className="lx-enter lx-word" style={{ "--d": `${200 + i * 30}ms` } as React.CSSProperties}>
      {children}
    </span>
  );
}

export function Hero() {
  const { t } = useApp();
  const helloWords = t.hero.hello.split(" ");
  const stageRef = useRef<HTMLDivElement>(null);

  // Mouse parallax on the floating icons
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const cx = (e.clientX / window.innerWidth - 0.5) * 2;
        const cy = (e.clientY / window.innerHeight - 0.5) * 2;
        stage.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
          const d = Number(el.dataset.depth);
          el.style.transform = `translate3d(${cx * d * -14}px, ${cy * d * -14}px, 0)`;
        });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-[72px]">
      {/* Backdrop glow + grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-20%] top-0 h-[760px] w-[760px] bg-[radial-gradient(closest-side,rgba(198,255,61,0.07),transparent)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at 60% 40%, black 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-6">
        <div>
          <p className="lx-peel mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-xs text-muted">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-lime" />
            {t.hero.available}
          </p>

          <h1 className="font-display font-extrabold leading-[0.88] tracking-[-0.04em]">
            <span className="block text-lg font-medium tracking-normal text-muted sm:text-xl">
              {helloWords.map((w, i) => (
                <Fragment key={w + i}>
                  {i > 0 && " "}
                  <Word i={i}>{w}</Word>
                </Fragment>
              ))}
            </span>
            <span className="mt-3 block text-[clamp(56px,10.5vw,128px)]">
              <Word i={helloWords.length}>Erick</Word>
            </span>
            <span className="block text-[clamp(56px,10.5vw,128px)]">
              <Word i={helloWords.length + 1}>de</Word>{" "}
              <Word i={helloWords.length + 2}>
                Paula<span className="text-lime">.</span>
              </Word>
            </span>
          </h1>

          <div className="mt-8 max-w-xl">
            <p className="font-display text-2xl font-bold sm:text-3xl">
              <Word i={helloWords.length + 3}>
                <span className="text-outline">{"<"}</span>
                {t.hero.role}
                <span className="text-outline">{" />"}</span>
              </Word>
            </p>
            <p className="lx-enter lx-actions mt-4 text-base leading-relaxed text-muted sm:text-lg">{t.hero.tagline}</p>
          </div>

          <div className="lx-enter lx-actions mt-9 flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollToId("contact")}
              className="press group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-bg hover:bg-[#d4ff6b]"
            >
              {t.hero.cta}
              <ArrowUpRight width={18} height={18} className="transition group-hover:rotate-45" />
            </button>
            <button
              onClick={() => scrollToId("about")}
              className="press inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium hover:border-fg"
            >
              {t.hero.more}
              <ArrowDown width={16} height={16} />
            </button>
          </div>
        </div>

        {/* Avatar stage */}
        <div ref={stageRef} className="relative mx-auto aspect-square w-full max-w-[460px]" aria-hidden>
          <div className="lx-fade absolute inset-0">
            <div className="animate-spin-slow absolute inset-[6%] rounded-full border border-dashed border-lime/25" />
            <div className="absolute inset-[18%] rounded-full border border-line" />
          </div>
          <div className="lx-rise absolute inset-[12%]">
            <Avatar />
          </div>

          <div className="lx-composer absolute inset-0">
          {techStack.map((tech, i) => {
            const o = orbit[i];
            return (
              <div
                key={tech.key}
                data-depth={o.d}
                className="absolute z-20 transition-transform duration-300 ease-out"
                style={{ left: `${o.x}%`, top: `${o.y}%` }}
              >
                <div
                  className="animate-float group relative"
                  style={{ animationDelay: `${i * -0.7}s`, animationDuration: `${5 + (i % 3)}s` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/tech/${tech.key}.svg`}
                    alt=""
                    className="rounded-[22%] shadow-[0_12px_30px_rgba(0,0,0,.55)] ring-1 ring-white/10"
                    style={{ width: `calc(clamp(38px, 6vw, 56px) * ${o.s})`, height: "auto" }}
                  />
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
