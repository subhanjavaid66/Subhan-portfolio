"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { education, experience, featured, profile, projects, skills } from "@/data/profile";
import { SatelliteCompare } from "../GeoGuardian";
import { VISUALS } from "../Projects";
import { Counter, Magnetic, Reveal, SplitWords } from "../motion-kit";
import { Tile } from "./Hero";

const ease = [0.22, 1, 0.36, 1] as const;

function Head({ k, title, sub }: { k: string; title: string; sub?: string }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <Reveal><div className="eyebrow flex items-center gap-3"><span className="text-accent">{k}</span><span className="h-px w-8 bg-line" /></div></Reveal>
        <SplitWords as="h2" text={title} className="mt-4 block text-4xl font-bold tracking-[-0.04em] md:text-6xl" />
      </div>
      {sub && <Reveal delay={0.1}><p className="max-w-sm text-sm leading-relaxed text-muted">{sub}</p></Reveal>}
    </div>
  );
}

const Tag = ({ t }: { t: string }) => <span className="rounded-md border border-line bg-white/[0.03] px-2 py-1 text-[11px] text-muted">{t}</span>;

/* ─────────────── About ─────────────── */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-4 py-24 md:px-8 md:py-32">
      <Head k="01" title="About me" sub="Backend engineer by foundation, AI/ML engineer by current obsession." />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <Tile inView className="p-7 md:col-span-7 md:p-9">
          <p className="text-xl leading-relaxed tracking-tight text-fg/90 md:text-2xl">
            I build backends that hold up, and <span className="g-text font-semibold">AI that&apos;s honest about how well it works.</span>
          </p>
          {profile.about.map((p) => <p key={p} className="mt-5 text-[15px] leading-relaxed text-muted">{p}</p>)}
        </Tile>
        <div className="grid grid-cols-2 gap-4 md:col-span-5">
          {profile.stats.map((s, i) => (
            <Tile inView key={s.label} delay={i * 0.07} className="flex flex-col justify-between p-6">
              <div className="g-text text-4xl font-bold tracking-[-0.04em] md:text-5xl"><Counter to={s.value} suffix={s.suffix} /></div>
              <div className="mt-3 text-xs text-muted">{s.label}</div>
            </Tile>
          ))}
        </div>
        {education.map((e, i) => (
          <Tile inView key={e.title} delay={i * 0.08} className="p-7 md:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="eyebrow">{i === 0 ? "Education" : "Before that"}</div>
                <div className="mt-3 text-lg font-semibold">{e.title}</div>
                <div className="text-sm text-muted">{e.org}</div>
              </div>
              <span className="mono shrink-0 rounded-md bg-white/[0.04] px-2 py-1 text-[11px] text-subtle">{e.period}</span>
            </div>
            <div className="mt-4 text-xs text-subtle">{e.note}</div>
          </Tile>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── Work ─────────────── */
export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1280px] px-4 py-24 md:px-8 md:py-32">
      <Head k="02" title="Selected work" sub="Computer vision, local LLM agents, satellite GeoAI, and security-hardened backend systems." />

      {/* featured */}
      <Tile inView className="p-5 md:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-medium text-accent">Featured</span>
              <span className="text-xs text-subtle">{featured.context}</span>
            </div>
            <h3 className="mt-5 text-3xl font-bold tracking-[-0.03em] md:text-4xl">{featured.title}</h3>
            <p className="mt-2 text-muted">{featured.tagline}</p>
            <p className="mt-5 text-sm leading-relaxed text-fg/75">{featured.description}</p>
            <div className="mt-5 grid gap-2">
              {featured.formulas.map((f) => (
                <div key={f.name} className="flex items-center justify-between rounded-xl border border-line bg-white/[0.02] px-3.5 py-2.5">
                  <span className="mono text-xs text-info">{f.name}</span>
                  <span className="text-sm text-fg/85">{f.expr}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">{featured.stack.map((s) => <Tag key={s} t={s} />)}</div>
          </div>
          <div className="lg:col-span-8"><SatelliteCompare /></div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {featured.pipeline.map((p, i) => (
            <motion.div key={p.k} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.07 }} className="bg-[#0a0a0f] p-4 transition-colors hover:bg-[#101018]">
              <div className="mono text-[10px] text-accent">{p.k}</div>
              <div className="mt-2 text-sm font-medium">{p.t}</div>
              <div className="mt-1 text-xs leading-snug text-subtle">{p.d}</div>
            </motion.div>
          ))}
        </div>
      </Tile>

      {/* project bento */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const V = VISUALS[p.visual];
          return (
            <Tile inView key={p.slug} delay={(i % 3) * 0.08} className={`group flex flex-col ${i < 2 ? "lg:col-span-1" : ""}`}>
              <div className="h-56 border-b border-line bg-[radial-gradient(ellipse_at_top,rgba(167,139,250,0.08),transparent_70%)]"><V /></div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-accent">{p.title}</h3>
                  <span className="mono text-xs text-subtle">{p.year}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{p.subtitle}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-fg/70">
                  {p.points.map((x) => <li key={x} className="flex gap-2.5"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{x}</li>)}
                </ul>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">{p.tags.map((t) => <Tag key={t} t={t} />)}</div>
              </div>
            </Tile>
          );
        })}
        <Tile inView delay={0.16} className="group flex min-h-72 flex-col justify-between p-7">
          <span className="eyebrow">More on GitHub</span>
          <div>
            <div className="text-4xl font-bold leading-[1] tracking-[-0.04em]">See the<br /><span className="g-text">source code</span></div>
            <a href={profile.github} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm transition hover:bg-white/[0.05]">
              github.com <span className="transition-transform group-hover:translate-x-1">↗</span>
            </a>
          </div>
        </Tile>
      </div>
    </section>
  );
}

/* ─────────────── Experience ─────────────── */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  return (
    <section id="experience" className="mx-auto max-w-[1280px] px-4 py-24 md:px-8 md:py-32">
      <Head k="03" title="Experience" sub="Three internships across government-scale systems and a product company." />
      <div ref={ref} className="relative grid gap-4 md:pl-10">
        <div className="absolute bottom-6 left-[13px] top-6 hidden w-px bg-line md:block" />
        <motion.div style={{ scaleY: h }} className="absolute bottom-6 left-[13px] top-6 hidden w-px origin-top bg-gradient-to-b from-accent to-info md:block" />
        {experience.map((e, i) => (
          <div key={e.period} className="relative">
            <span className={`absolute -left-[32px] top-8 hidden h-[11px] w-[11px] rounded-full border-2 md:block ${e.current ? "border-accent bg-accent shadow-[0_0_14px_#a78bfa]" : "border-subtle bg-canvas"}`} />
            <Tile inView delay={i * 0.06} className="p-7">
              <div className="grid gap-4 md:grid-cols-[220px_1fr]">
                <div>
                  <div className="mono text-xs text-subtle">{e.period}</div>
                  {e.current && <span className="mt-2 inline-block rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-medium text-accent">Current</span>}
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{e.role}</h3>
                  <div className="text-sm text-muted">{e.org} <span className="text-subtle">· {e.team}</span></div>
                  <ul className="mt-4 space-y-2 text-sm text-fg/70">
                    {e.points.map((p) => <li key={p} className="flex gap-2.5"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-info" />{p}</li>)}
                  </ul>
                </div>
              </div>
            </Tile>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── Stack ─────────────── */
const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4", "md:col-span-12"];
export function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-[1280px] px-4 py-24 md:px-8 md:py-32">
      <Head k="04" title="Tech stack" sub="The tools I reach for, grouped by where they sit in the system." />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {skills.map((s, i) => (
          <Tile inView key={s.group} delay={(i % 3) * 0.07} className={`p-7 ${SPANS[i]}`}>
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold tracking-tight">{s.group}</span>
              <span className="mono text-xs text-subtle">{String(s.items.length).padStart(2, "0")}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.items.map((it, j) => (
                <motion.span key={it} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + j * 0.03, ease }}
                  className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-sm text-fg/85 transition-colors hover:border-accent/50 hover:text-accent">
                  {it}
                </motion.span>
              ))}
            </div>
          </Tile>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── Contact ─────────────── */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch {} };
  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-4 pb-10 pt-24 md:px-8 md:pt-32">
      <Tile inView className="relative overflow-hidden p-8 md:p-16">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70%] -translate-x-1/2 rounded-full bg-accent/25 blur-[100px]" />
        <div className="relative text-center">
          <div className="eyebrow">05 · Contact</div>
          <h2 className="mx-auto mt-6 max-w-3xl text-5xl font-bold leading-[0.95] tracking-[-0.045em] md:text-7xl">
            Let&apos;s build something <span className="g-text">great together.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-muted">Open to backend and AI/ML roles and internships. I usually reply within a day.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-2 rounded-xl bg-fg px-6 py-3.5 font-semibold text-canvas shadow-[0_10px_50px_-10px_rgba(167,139,250,0.7)]">{profile.email} →</a>
            </Magnetic>
            <button onClick={copy} className="rounded-xl border border-line bg-white/[0.03] px-5 py-3.5 text-sm transition hover:bg-white/[0.07]">{copied ? "Copied ✓" : "Copy email"}</button>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-muted">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-u hover:text-fg">LinkedIn ↗</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="link-u hover:text-fg">GitHub ↗</a>
            <a href={profile.cv} download className="link-u hover:text-fg">Résumé ↓</a>
            <span>{profile.phone}</span>
          </div>
        </div>
      </Tile>
      <footer className="mt-8 flex flex-col items-center justify-between gap-2 px-2 text-xs text-subtle md:flex-row">
        <span>© 2026 {profile.name}. All rights reserved.</span>
        <span>{profile.location}</span>
      </footer>
    </section>
  );
}
