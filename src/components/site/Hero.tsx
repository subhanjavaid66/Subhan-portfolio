"use client";

import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { Counter, Magnetic, spotlight } from "../motion-kit";
import { useScrollTo } from "./Chrome";

const ease = [0.22, 1, 0.36, 1] as const;

export function Tile({ children, className = "", delay = 0, onClick, inView = false }: { children: ReactNode; className?: string; delay?: number; onClick?: () => void; inView?: boolean }) {
  const anim = { opacity: 1, y: 0, filter: "blur(0px)" };
  return (
    <motion.div
      onMouseMove={spotlight}
      onClick={onClick}
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      {...(inView ? { whileInView: anim, viewport: { once: true, margin: "-60px" } } : { animate: anim })}
      transition={{ duration: 0.9, ease, delay }}
      className={`tile ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}

function useLahore() {
  const [t, setT] = useState<Date | null>(null);
  useEffect(() => { setT(new Date()); const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id); }, []);
  const f = (o: Intl.DateTimeFormatOptions) => (t ? new Intl.DateTimeFormat("en-GB", { timeZone: profile.timezone, ...o }).format(t) : "--");
  return { hm: f({ hour: "2-digit", minute: "2-digit" }), s: f({ second: "2-digit" }), day: f({ weekday: "long", day: "numeric", month: "short" }) };
}

const STACK_A = ["Laravel", "Node.js", "Express", "Django", "DRF", "MySQL", "SQL Server", "REST APIs", "JWT", "RBAC"];
const STACK_B = ["YOLOv8", "Roboflow", "Ollama", "Gemma", "LLM Agents", "Google Earth Engine", "Sentinel-2", "Scikit-learn", "Streamlit", "React"];

export function Hero() {
  const go = useScrollTo();
  const t = useLahore();
  const words = ["Building", "backends", "that", "scale", "and"];

  return (
    <section id="top" className="relative mx-auto max-w-[1280px] px-4 pb-10 pt-28 md:px-8 md:pt-32">

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        {/* intro */}
        <Tile className="p-7 md:col-span-6 md:p-9 lg:col-span-6 lg:row-span-2" delay={0.05}>
          <div className="eyebrow">AI/ML & Backend Engineer · Lahore</div>
          <h1 className="mt-7 text-[46px] font-bold leading-[0.95] tracking-[-0.045em] sm:text-[64px] xl:text-[76px]">
            {words.map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.9, ease }}>
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
            <span className="inline-block overflow-hidden pb-2 align-bottom">
              <motion.span className="g-text inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.65, duration: 0.9, ease }}>
                AI that ships.
              </motion.span>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted md:text-base">
            I&apos;m <span className="text-fg">Subhan Javaid</span>, an AI/ML Engineer Intern at PITB and final-year Software Engineering student. I build secure REST APIs in Laravel, Node.js and Django, and ship models from YOLOv8 vision to local LLM agents and satellite GeoAI.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, ease }} className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <button onClick={() => go("work")} className="group flex items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-canvas shadow-[0_10px_40px_-10px_rgba(167,139,250,0.6)]">
                View my work <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </Magnetic>
            <Magnetic>
              <button onClick={() => go("contact")} className="rounded-xl border border-line bg-ink/[0.03] px-5 py-3 text-sm font-medium transition hover:bg-ink/[0.07]">Get in touch</button>
            </Magnetic>
          </motion.div>
        </Tile>

        {/* now */}
        <Tile className="flex flex-col justify-between p-7 md:col-span-3 lg:col-span-3" delay={0.15}>
          <div className="flex items-center justify-between">
            <span className="eyebrow">Now</span>
            <span className="flex items-center gap-1.5 text-xs text-emerald-400"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400 text-emerald-400" />Live</span>
          </div>
          <div className="mt-6">
            <div className="text-2xl font-semibold leading-tight tracking-tight">AI/ML Intern<br />@ PITB · AIRI</div>
            <div className="mt-2 text-sm text-muted">Since Oct 2026</div>
          </div>
          <div className="mt-6">
            <div className="mb-1.5 flex justify-between text-[11px] text-subtle"><span>Task 3 · GeoGuardian</span><span>in progress</span></div>
            <div className="h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-accent to-info" initial={{ width: 0 }} animate={{ width: "72%" }} transition={{ delay: 1, duration: 1.6, ease }} />
            </div>
          </div>
        </Tile>

        {/* metric */}
        <Tile className="flex flex-col justify-between p-7 md:col-span-3 lg:col-span-3" delay={0.22}>
          <span className="eyebrow">mAP@50</span>
          <div className="g-text mt-4 text-6xl font-bold tracking-[-0.04em]"><Counter to={0.793} decimals={3} /></div>
          <div className="text-sm text-muted">YOLOv8n helmet detection</div>
          <div className="mt-5 flex h-12 items-end gap-2">
            {[["P", 0.801], ["R", 0.732], ["mAP", 0.793]].map(([k, v], i) => (
              <div key={k as string} className="flex flex-1 flex-col items-center gap-1">
                <motion.div className="w-full rounded-md bg-gradient-to-t from-accent/30 to-accent" initial={{ height: 0 }} animate={{ height: `${((v as number) - 0.6) * 220}px` }} transition={{ delay: 1 + i * 0.12, duration: 1, ease }} />
                <span className="mono text-[9px] text-subtle">{k}</span>
              </div>
            ))}
          </div>
        </Tile>

        {/* geo featured */}
        <Tile className="group p-0 md:col-span-6 lg:col-span-6" delay={0.3} onClick={() => go("work")}>
          <div className="grid h-full grid-cols-1 sm:grid-cols-[1fr_1.1fr]">
            <div className="flex flex-col justify-between p-7">
              <span className="eyebrow">Featured</span>
              <div className="mt-6">
                <div className="text-2xl font-semibold tracking-tight">Punjab GeoGuardian</div>
                <div className="mt-2 text-sm text-muted">Satellite change detection · Sentinel-2 · NDVI / NDBI</div>
              </div>
              <span className="mt-6 text-sm text-accent">Explore the map <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
            </div>
            <div className="relative min-h-44 overflow-hidden border-t border-line sm:border-l sm:border-t-0">
              <div className="absolute inset-0 bg-[linear-gradient(115deg,#29502c_0%,#3f7a3a_30%,#8b8f91_31%,#a7a9ab_52%,#356b34_53%,#5c8a3f_100%)]" />
              <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_22px,rgba(0,0,0,0.14)_22px_23px),repeating-linear-gradient(0deg,transparent_0_16px,rgba(0,0,0,0.14)_16px_17px)]" />
              <div className="absolute inset-0 bg-gradient-to-r from-surface via-transparent to-transparent opacity-80" />
              <div className="sweep absolute inset-y-0 w-px bg-white shadow-[0_0_12px_white]" />
              <span className="mono absolute right-3 top-3 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">2019 → 2025</span>
            </div>
          </div>
        </Tile>

        {/* stack marquee */}
        <Tile className="py-6 md:col-span-4 lg:col-span-8" delay={0.38}>
          <div className="flex items-center justify-between px-7"><span className="eyebrow">Stack</span><span className="text-xs text-subtle">Backend · AI/ML · Data</span></div>
          {[STACK_A, STACK_B].map((row, r) => (
            <div key={r} className="marquee mt-4 overflow-hidden">
              <div className={`marquee-track flex w-max gap-2 ${r ? "rev" : ""}`}>
                {[...row, ...row].map((s, i) => (
                  <span key={i} className="rounded-lg border border-line bg-ink/[0.03] px-3 py-1.5 text-[13px] text-fg/85">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </Tile>

        {/* clock */}
        <Tile className="flex flex-col justify-between p-7 md:col-span-2 lg:col-span-4" delay={0.44}>
          <span className="eyebrow">Local time · Lahore</span>
          <div className="mt-4 flex items-baseline gap-1.5 text-5xl font-bold tabular-nums tracking-[-0.04em]">
            {t.hm}<span className="text-xl text-subtle">{t.s}</span>
          </div>
          <div className="mt-1 text-sm text-muted">{t.day} · PKT (UTC+5)</div>
        </Tile>
      </div>
    </section>
  );
}
