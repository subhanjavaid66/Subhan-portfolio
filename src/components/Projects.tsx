"use client";

import { motion } from "motion/react";
import { profile, projects, type Project } from "@/data/profile";
import { Reveal, SectionLabel, SplitWords, ease, spotlight } from "./motion-kit";

/* ───────── card visuals ───────── */
function Metrics() {
  const m = [
    { k: "Precision", v: 0.801 },
    { k: "Recall", v: 0.732 },
    { k: "mAP@50", v: 0.793 },
  ];
  return (
    <div className="grid h-full grid-cols-[1fr_1.2fr] gap-5 p-6">
      <div className="relative overflow-hidden rounded-xl border border-line bg-[linear-gradient(160deg,#1b2029,#0f1217)]">
        {/* stylised detection frame */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <circle cx="38" cy="36" r="9" fill="#2a303b" />
          <path d="M22 90 Q24 52 38 50 Q52 52 54 90Z" fill="#2a303b" />
          <circle cx="72" cy="42" r="8" fill="#2a303b" />
          <path d="M58 92 Q60 58 72 56 Q84 58 86 92Z" fill="#2a303b" />
        </svg>
        <motion.div
          className="absolute rounded-sm border-2 border-accent"
          style={{ left: "22%", top: "16%", width: "32%", height: "30%" }}
          initial={{ opacity: 0, scale: 1.3 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6, ease }}
        >
          <span className="mono absolute -top-4 left-[-2px] whitespace-nowrap bg-accent px-1 text-[8px] text-canvas">helmet 0.91</span>
        </motion.div>
        <motion.div
          className="absolute rounded-sm border-2 border-warn"
          style={{ left: "57%", top: "24%", width: "30%", height: "28%" }}
          initial={{ opacity: 0, scale: 1.3 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.6, ease }}
        >
          <span className="mono absolute -top-4 left-[-2px] whitespace-nowrap bg-warn px-1 text-[8px] text-canvas">no_helmet 0.84</span>
        </motion.div>
        <span className="mono absolute bottom-2 left-2 text-[8px] text-subtle">illustration</span>
      </div>
      <div className="flex flex-col justify-center gap-4">
        {m.map((x, i) => (
          <div key={x.k}>
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="text-muted">{x.k}</span>
              <span className="mono">{x.v.toFixed(3)}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-fg/[0.06]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent/60 to-accent"
                initial={{ width: 0 }} whileInView={{ width: `${x.v * 100}%` }} viewport={{ once: true }}
                transition={{ duration: 1.4, ease, delay: 0.2 + i * 0.15 }}
              />
            </div>
          </div>
        ))}
        <div className="mono text-[10px] text-subtle">validation set · YOLOv8n · 640×640</div>
      </div>
    </div>
  );
}

function Agent() {
  const nodes = ["Planner", "Executor", "Generator", "Reviewer"];
  return (
    <div className="flex h-full flex-col justify-center gap-6 p-6">
      <div className="relative flex items-center justify-between">
        <div className="absolute left-[6%] right-[6%] top-1/2 h-px bg-line" />
        <motion.div
          className="absolute top-1/2 h-1.5 w-10 -translate-y-1/2 rounded-full bg-accent blur-[2px]"
          animate={{ left: ["4%", "88%"] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
        />
        {nodes.map((n, i) => (
          <motion.div
            key={n}
            className="relative z-10 rounded-lg border border-line bg-canvas px-2.5 py-2 text-[11px] sm:px-3 sm:text-xs"
            initial={{ y: 10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
            transition={{ delay: i * 0.12, ease, duration: 0.6 }}
          >
            {n}
          </motion.div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {["trend_research()", "hashtag_tool()", "content_analyzer()", "memory.save()"].map((t, i) => (
          <motion.span
            key={t}
            className="mono rounded-md bg-fg/[0.05] px-2 py-1 text-[10px] text-muted"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.5 }}
          >
            {t}
          </motion.span>
        ))}
      </div>
      <div className="mono text-center text-[10px] text-subtle">ollama · gemma3:4b · runs 100% locally</div>
    </div>
  );
}

function Tests() {
  const lines = [
    "✓ admin can manage departments",
    "✓ student cannot access admin routes",
    "✓ registration requires pre-registered record",
    "✓ downloads gated behind auth binding",
    "✓ session invalidated on role promotion",
  ];
  return (
    <div className="mono flex h-full flex-col justify-center p-6 text-[11px] leading-6">
      <div className="text-subtle">$ php artisan test</div>
      {lines.map((l, i) => (
        <motion.div key={l} className="text-accent/90"
          initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.18, duration: 0.4 }}>
          {l}
        </motion.div>
      ))}
      <motion.div className="mt-2 text-fg"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.3 }}>
        Tests: <span className="text-accent">15 passed</span> (60 assertions)
      </motion.div>
    </div>
  );
}

const METHOD: Record<string, string> = { GET: "text-info", POST: "text-accent", PUT: "text-[#f5c96b] light:text-amber-600", DELETE: "text-warn" };
function Api() {
  const eps = [
    ["POST", "/api/auth/login"],
    ["GET", "/api/products?q=&category="],
    ["POST", "/api/cart/items"],
    ["PUT", "/api/orders/:id"],
    ["DELETE", "/api/cart/items/:id"],
  ];
  return (
    <div className="mono flex h-full flex-col justify-center gap-2 p-6 text-[11px]">
      {eps.map(([m, p], i) => (
        <motion.div key={p} className="flex items-center gap-3 rounded-md border border-line bg-canvas px-3 py-1.5"
          initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: i * 0.1, ease, duration: 0.5 }}>
          <span className={`w-12 ${METHOD[m]}`}>{m}</span>
          <span className="truncate text-fg/80">{p}</span>
          <span className="ml-auto text-subtle">200</span>
        </motion.div>
      ))}
    </div>
  );
}

function Crud() {
  return (
    <div className="flex h-full items-center justify-center gap-3 p-6">
      {["Create", "Read", "Update", "Delete"].map((c, i) => (
        <motion.div key={c}
          className="grid aspect-square w-[22%] place-items-center rounded-xl border border-line bg-canvas"
          initial={{ rotateY: 90, opacity: 0 }} whileInView={{ rotateY: 0, opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: i * 0.12, duration: 0.7, ease }}>
          <div className="text-center">
            <div className="serif text-3xl text-accent">{c[0]}</div>
            <div className="mono mt-1 text-[9px] text-subtle">{c.toUpperCase()}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export const VISUALS: Record<Project["visual"], () => React.ReactElement> = {
  metrics: Metrics, agent: Agent, tests: Tests, api: Api, crud: Crud,
};

function Card({ p, i, wide }: { p: Project; i: number; wide?: boolean }) {
  const V = VISUALS[p.visual];
  return (
    <Reveal delay={(i % 2) * 0.1} className={wide ? "md:col-span-2 lg:col-span-1" : ""}>
      <article onMouseMove={spotlight} className="spot group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface">
        <div className="h-60 border-b border-line bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03),transparent_70%)]">
          <V />
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:text-accent">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.subtitle}</p>
            </div>
            <span className="mono shrink-0 text-xs text-subtle">{p.year}</span>
          </div>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-fg/75">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{pt}</li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
            {p.tags.map((t) => (
              <span key={t} className="mono rounded-md bg-fg/[0.05] px-2 py-1 text-[10px] text-muted">{t}</span>
            ))}
          </div>
          {p.links && p.links.length > 0 && (
            <div className="mt-5 flex gap-4 text-sm">
              {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link-u">{l.label} ↗</a>)}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel index="03" label="More work" />
          <SplitWords as="h2" text="Selected projects" className="mt-8 block text-5xl font-semibold tracking-[-0.04em] md:text-7xl" />
        </div>
        <Reveal>
          <p className="max-w-sm text-sm text-muted">
            From computer vision and local LLM agents to security-hardened Laravel systems and REST APIs.
          </p>
        </Reveal>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Card key={p.slug} p={p} i={i} />
        ))}
        <Reveal delay={0.1}>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            onMouseMove={spotlight}
            className="spot group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl border border-dashed border-line bg-canvas p-7"
          >
            <div className="grid-bg absolute inset-0 opacity-70" />
            <span className="eyebrow relative">More on GitHub</span>
            <div className="relative">
              <div className="serif text-5xl leading-[0.95] md:text-6xl">
                See the<br /><span className="text-grad">source code</span>
              </div>
              <div className="mt-6 flex items-center gap-3 text-sm text-muted transition-colors group-hover:text-fg">
                Repositories, notebooks & READMEs
                <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-canvas">↗</span>
              </div>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
