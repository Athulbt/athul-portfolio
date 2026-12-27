"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { openBuildInfo } from "../components/BuildInfo";
import { openTerminal } from "../components/Terminal";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Nav({ projectCount, serviceCount }: { projectCount: number; serviceCount: number }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Work", count: projectCount },
    { id: "services", label: "Services", count: serviceCount },
    { id: "contact", label: "Contact" },
  ];
  // The bar shows the essentials; the menu button opens every section.
  const menu = [links[0], links[1], links[2], links[3], { id: "experience", label: "Experience" }, { id: "skills", label: "Skills" }, { id: "education", label: "Education" }, links[4]];

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const onHero = active === "home";

  return (
    <>
      <header
        className={`z-50 flex h-[4.5rem] items-center justify-between px-[var(--gutter)] text-white ${
          // On the hero the bar belongs to the orange panel; after it, it sticks to the window.
          onHero ? "absolute inset-x-0 top-0 md:inset-x-[3.5%] md:top-[calc(var(--hero-h)*0.055)]" : "bar-in fixed inset-x-0 top-0 bg-ink"
        }`}
      >
        <a href="#home" className="text-xl font-bold tracking-tight">ATHUL<sup className="ml-0.5 text-[0.6em] font-semibold">®</sup></a>
        <nav aria-label="Main" className="hidden items-center gap-[clamp(1.5rem,5.5vw,6rem)] md:flex">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id} className="group text-sm font-medium">
              <span className="link decoration-transparent" aria-current={active === l.id}>{l.label}</span>
              {l.count !== undefined && <span className="ml-1.5 text-[11px] text-white/85">({pad(l.count)})</span>}
            </a>
          ))}
        </nav>
        <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="group -mr-2 grid h-11 w-[3.625rem] cursor-pointer place-items-center">
          <span className="grid w-[42px] justify-items-end gap-[9px]"><i className="h-0.5 w-full bg-white" /><i className="h-0.5 w-full bg-white transition-[width] duration-300 group-hover:w-2/3" /></span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="tone-ink fixed inset-0 z-[70] flex flex-col overflow-y-auto px-[var(--gutter)] pb-8"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
              <span className="text-2xl font-bold tracking-tight">Menu</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 relative h-11 w-[3.625rem] cursor-pointer">
                {/* The two bars fold into a cross */}
                {[1, -1].map((d) => (
                  <motion.i key={d} className="absolute top-1/2 left-2 h-0.5 w-[42px] bg-white" initial={{ y: d * -5.5, rotate: 0 }} animate={{ y: 0, rotate: d * 45 }} transition={{ duration: 0.4, delay: 0.3 }} />
                ))}
              </button>
            </div>
            <nav aria-label="All sections" className="my-auto grid py-6">
              {menu.map((l) => (
                <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="display py-1.5 text-[clamp(2.4rem,min(9vw,8svh),5rem)] transition-colors hover:text-brand">
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <button className="link cursor-pointer" onClick={() => { setOpen(false); openBuildInfo(); }}>How I built this</button>
              <button className="link cursor-pointer" onClick={() => { setOpen(false); openTerminal(); }}>Open the terminal</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
