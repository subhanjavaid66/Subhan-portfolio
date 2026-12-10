"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { featured } from "@/data/profile";
import { Reveal, SectionLabel, SplitWords, ease, spotlight } from "./motion-kit";

/* ──────────────────────────────────────────────────────────────
   Procedural "satellite" scene: an illustrative simulation of a
   peri-urban zone in 2019 vs 2025 (not real project output).
   ────────────────────────────────────────────────────────────── */
const GW = 200, GH = 130, PX = 4;
type Mode = "rgb" | "ndvi" | "class" | "change";
const C = { Veg: 0, Urban: 1, Other: 2 } as const;

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildScene() {
  const r = rng(1947);
  // value noise lattice
  const L = 24, lat: number[] = [];
  for (let i = 0; i < (L + 1) * (L + 1); i++) lat.push(r());
  const noise = (x: number, y: number) => {
    const fx = (x / GW) * L, fy = (y / GH) * L;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
    const s = (a: number) => a * a * (3 - 2 * a);
    const g = (i: number, j: number) => lat[Math.min(j, L) * (L + 1) + Math.min(i, L)];
    const a = g(x0, y0) + (g(x0 + 1, y0) - g(x0, y0)) * s(tx);
    const b = g(x0, y0 + 1) + (g(x0 + 1, y0 + 1) - g(x0, y0 + 1)) * s(tx);
    return a + (b - a) * s(ty);
  };
  // field parcels
  const parcel: number[] = [];
  const pw = 9, ph = 6;
  const parcels: number[] = [];
  for (let i = 0; i < 2000; i++) parcels.push(r());

  const cls19 = new Uint8Array(GW * GH), cls25 = new Uint8Array(GW * GH);
  const tone = new Float32Array(GW * GH);
  const road = new Uint8Array(GW * GH);
  const core = { x: GW * 0.2, y: GH * 0.3 };

  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const i = y * GW + x;
    const n = noise(x, y);
    // corridor along a diagonal "road"
    const t = Math.max(0, Math.min(1, ((x - core.x) * 0.82 + (y - core.y) * 0.57) / 190));
    const rx = core.x + t * 190 * 0.82, ry = core.y + t * 190 * 0.57;
    const dRoad = Math.hypot(x - rx, y - ry);
    const dCore = Math.hypot(x - core.x, (y - core.y) * 1.2);
    // secondary ring road
    const ring = Math.abs(dCore - 62);
    if (dRoad < 1.2 || (ring < 0.9 && x < GW * 0.6)) road[i] = 1;

    const u = Math.max(Math.exp(-dCore / 34), Math.exp(-dRoad / 9) * (1 - t * 0.55) * 0.95, Math.exp(-ring / 5) * 0.55);
    const score = u + (n - 0.5) * 0.45;

    // river: sinuous band
    const riverY = GH * 0.82 + Math.sin(x / 14) * 6 + Math.sin(x / 5.3) * 1.5;
    const water = Math.abs(y - riverY) < 2.4 && x > GW * 0.15;
    const bare = n > 0.86 && score < 0.4;

    const pid = Math.floor(x / pw) + Math.floor(y / ph) * 40;
    tone[i] = parcels[pid % parcels.length] * 0.7 + r() * 0.3;
    parcel[i] = pid;

    if (water || bare) { cls19[i] = cls25[i] = C.Other; tone[i] = water ? -1 : tone[i]; continue; }
    cls19[i] = score > 0.66 || road[i] && score > 0.35 ? C.Urban : C.Veg;
    cls25[i] = score > 0.37 || road[i] ? C.Urban : C.Veg;
    if (cls19[i] === C.Urban) cls25[i] = C.Urban;
  }
  return { cls19, cls25, tone, road, parcel };
}

type Scene = ReturnType<typeof buildScene>;

function paint(ctx: CanvasRenderingContext2D, s: Scene, year: 19 | 25, mode: Mode) {
  const W = GW * PX, H = GH * PX;
  const img = ctx.createImageData(W, H);
  const d = img.data;
  const r = rng(year === 19 ? 7 : 11);
  const cls = year === 19 ? s.cls19 : s.cls25;
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const i = y * GW + x;
    const c = cls[i], t = s.tone[i];
    for (let py = 0; py < PX; py++) for (let px = 0; px < PX; px++) {
      const j = ((y * PX + py) * W + x * PX + px) * 4;
      const j2 = (r() - 0.5) * 18;
      let R = 0, G = 0, B = 0;
      if (mode === "rgb" || mode === "change") {
        if (c === C.Veg) {
          if (t > 0.72) { R = 150; G = 128; B = 86; }        // harvested / fallow
          else if (t > 0.4) { R = 86; G = 128; B = 64; }      // crop
          else { R = 52; G = 92; B = 48; }                    // dense green
          if (year === 25) { R += 4; G -= 4; }
        } else if (c === C.Urban) {
          const b = 135 + ((x * 7 + y * 13 + px * 3 + py * 5) % 5) * 12;
          R = b; G = b - 4; B = b - 8;
          if ((x + y * 3) % 4 === 0 && py < 2) { R -= 50; G -= 50; B -= 45; }
          if (s.road[i]) { R = G = B = 70; }
        } else {
          if (t < 0) { R = 34; G = 64; B = 76; } else { R = 176; G = 156; B = 118; }
        }
        R += j2; G += j2; B += j2;
        if (mode === "change") {
          const conv = s.cls19[i] === C.Veg && s.cls25[i] === C.Urban;
          if (conv) { R = 255; G = 59 + j2; B = 48; }
          else { const g = (R + G + B) / 3 * 0.45; R = G = B = g; }
        }
      } else if (mode === "ndvi") {
        let v = c === C.Veg ? 0.75 - t * 0.55 : c === C.Urban ? 0.05 : t < 0 ? -0.3 : 0.12;
        v += j2 / 400;
        // red → yellow → green ramp
        const k = Math.max(0, Math.min(1, (v + 0.3) / 1.1));
        if (k < 0.5) { R = 215; G = 48 + k * 2 * 170; B = 39; }
        else { R = 215 - (k - 0.5) * 2 * 189; G = 218 - (k - 0.5) * 2 * 68; B = 39 + (k - 0.5) * 2 * 40; }
      } else {
        if (c === C.Veg) { R = 63; G = 174; B = 106; }
        else if (c === C.Urban) { R = 154; G = 160; B = 166; }
        else { R = 217; G = 178; B = 106; }
      }
      d[j] = R; d[j + 1] = G; d[j + 2] = B; d[j + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

const MODES: { id: Mode; label: string }[] = [
  { id: "rgb", label: "True colour" },
  { id: "ndvi", label: "NDVI" },
  { id: "class", label: "Classified" },
  { id: "change", label: "Change" },
];

export function SatelliteCompare() {
  const scene = useMemo(() => (typeof window === "undefined" ? null : buildScene()), []);
  const a = useRef<HTMLCanvasElement>(null);
  const b = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("rgb");
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  useEffect(() => {
    if (!scene || !a.current || !b.current) return;
    paint(a.current.getContext("2d")!, scene, 19, mode === "change" ? "rgb" : mode);
    paint(b.current.getContext("2d")!, scene, 25, mode);
  }, [scene, mode]);

  // gentle intro sweep
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1800);
        if (!dragging.current) setPos(50 + Math.sin(p * Math.PI * 2) * 30 * (1 - p));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const move = (e: PointerEvent) => {
    if (!dragging.current || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex gap-1 rounded-full bg-canvas p-1">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`relative rounded-full px-3.5 py-1.5 text-xs transition-colors ${mode === m.id ? "text-canvas" : "text-muted hover:text-fg"}`}
            >
              {mode === m.id && <motion.span layoutId="geo-tab" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{m.label}</span>
            </button>
          ))}
        </div>
        <div className="mono text-[11px] text-subtle">Sentinel-2 · 10 m · AOI: Lahore peri-urban</div>
      </div>

      <div
        ref={wrap}
        data-cursor
        className="relative aspect-[200/130] touch-none select-none"
        onPointerDown={(e) => { dragging.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); move(e); }}
        onPointerMove={move}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <canvas ref={b} width={GW * PX} height={GH * PX} className="absolute inset-0 h-full w-full" />
        <canvas
          ref={a}
          width={GW * PX}
          height={GH * PX}
          className="absolute inset-0 h-full w-full"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
        <div className="pointer-events-none absolute inset-y-0 w-px bg-fg" style={{ left: `${pos}%` }}>
          <div className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-fg/60 bg-canvas/70 text-xs backdrop-blur">
            ⇆
          </div>
        </div>
        <span className="mono absolute left-3 top-3 rounded-md bg-canvas/75 px-2 py-1 text-[11px] backdrop-blur">2019</span>
        <span className="mono absolute right-3 top-3 rounded-md bg-canvas/75 px-2 py-1 text-[11px] backdrop-blur">
          2025{mode === "change" ? " · change" : ""}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[11px] text-muted">
        <div className="flex flex-wrap gap-4">
          {mode === "ndvi" ? (
            <span className="flex items-center gap-2">
              <span className="h-2 w-24 rounded-full bg-[linear-gradient(90deg,#d73027,#fee08b,#1a9850)]" /> low → high vegetation
            </span>
          ) : mode === "change" ? (
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-[#ff3b30]" /> Vegetation → Built-up</span>
          ) : (
            <>
              <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-[#3fae6a]" /> Vegetation / Agriculture</span>
              <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-[#9aa0a6]" /> Built-up / Urban</span>
              <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-[#d9b26a]" /> Other</span>
            </>
          )}
        </div>
        <span className="text-subtle">Illustrative simulation of the workflow · drag to compare</span>
      </div>
    </div>
  );
}

export function GeoGuardian() {
  return (
    <section id="work" className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
        <SectionLabel index="02" label="Featured project" />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="eyebrow !text-accent">{featured.context} · {featured.year}</div>
            </Reveal>
            <SplitWords as="h2" text={featured.title} className="mt-4 block text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-7xl" />
            <Reveal delay={0.1}>
              <p className="serif mt-4 text-2xl text-fg/80 md:text-3xl">{featured.tagline}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-[15px] leading-relaxed text-muted md:text-base">{featured.description}</p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-2">
                {featured.stack.map((s) => (
                  <span key={s} className="rounded-full border border-line px-3 py-1 text-xs text-fg/80">{s}</span>
                ))}
              </div>
            </Reveal>
            {(featured.links.repo || featured.links.demo) && (
              <Reveal delay={0.35}>
                <div className="mt-8 flex gap-4 text-sm">
                  {featured.links.repo && <a className="link-u" href={featured.links.repo} target="_blank" rel="noreferrer">Source code ↗</a>}
                  {featured.links.demo && <a className="link-u" href={featured.links.demo} target="_blank" rel="noreferrer">Live dashboard ↗</a>}
                </div>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.15} className="lg:col-span-7">
            <SatelliteCompare />
          </Reveal>
        </div>

        {/* formulas */}
        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {featured.formulas.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1}>
              <div onMouseMove={spotlight} className="spot rounded-2xl border border-line bg-surface p-6">
                <div className="flex items-baseline justify-between">
                  <span className="mono text-sm text-accent">{f.name}</span>
                  <span className="text-xs text-subtle">{f.note}</span>
                </div>
                <div className="serif mt-4 text-3xl md:text-4xl">{f.expr}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {featured.results.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {featured.results.map((r) => (
              <div key={r.label} className="rounded-2xl border border-line bg-surface p-6">
                <div className="serif text-4xl">{r.value}</div>
                <div className="mt-1 text-xs text-muted">{r.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* pipeline */}
        <div className="mt-20">
          <Reveal><div className="eyebrow mb-6">End-to-end GeoAI pipeline</div></Reveal>
          <div className="relative grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {featured.pipeline.map((p, i) => (
              <motion.div
                key={p.k}
                onMouseMove={spotlight}
                className="spot group bg-canvas p-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease, delay: (i % 4) * 0.08 }}
              >
                <div className="flex items-center justify-between">
                  <span className="mono text-xs text-accent">{p.k}</span>
                  <motion.span
                    className="h-px flex-1 origin-left bg-accent/40 ml-4"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease, delay: 0.3 + i * 0.08 }}
                  />
                </div>
                <div className="mt-6 text-lg transition-colors group-hover:text-accent">{p.t}</div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
