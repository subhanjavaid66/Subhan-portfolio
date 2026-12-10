"use client";

import Lenis from "lenis";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";

const ScrollCtx = createContext<(id: string) => void>(() => {});
export const useScrollTo = () => useContext(ScrollCtx);

export const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export function Chrome({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.1 });
    lenis.current = l;
    let id = 0;
    const raf = (t: number) => { l.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { offset: -90, duration: 1.3 });
    else el.scrollIntoView({ behavior: "smooth" });
  }, []);
  return (
    <ScrollCtx.Provider value={scrollTo}>
      <Progress />
      <Nav />
      {children}
    </ScrollCtx.Provider>
  );
}

function Progress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent to-info" />;
}

function Nav() {
  const go = useScrollTo();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 30);
    s(); window.addEventListener("scroll", s, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", s); io.disconnect(); };
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
        <div className={`mx-auto flex max-w-[1280px] items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-500 md:px-5 ${scrolled ? "border-line bg-[#0a0a0f]/75 backdrop-blur-xl" : "border-transparent"}`}>
          <button onClick={() => go("top")} className="flex items-center gap-2.5 font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-info text-xs font-bold text-canvas">SJ</span>
            <span className="hidden sm:block">Subhan Javaid</span>
          </button>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => go(n.id)} className={`relative rounded-lg px-3.5 py-1.5 text-sm transition-colors ${active === n.id ? "text-fg" : "text-muted hover:text-fg"}`}>
                {active === n.id && <motion.span layoutId="nav-bg" className="absolute inset-0 rounded-lg bg-white/[0.07]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{n.label}</span>
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm lg:flex">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400 text-emerald-400" /> Available for work
            </span>
            <a href={profile.cv} download className="rounded-xl bg-fg px-4 py-1.5 text-sm font-semibold text-canvas transition hover:bg-white">Résumé</a>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid h-9 w-9 place-items-center rounded-lg border border-line md:hidden">
              <span className="flex flex-col gap-1.5"><span className={`h-px w-4 bg-fg transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} /><span className={`h-px w-4 bg-fg transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} /></span>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-canvas/95 px-8 backdrop-blur-xl md:hidden">
            {NAV.map((n, i) => (
              <motion.button key={n.id} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}
                onClick={() => { setOpen(false); go(n.id); }} className="text-left text-4xl font-semibold tracking-tight">{n.label}</motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
