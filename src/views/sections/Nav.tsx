"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { openBuildInfo } from "../components/BuildInfo";
import { openTerminal } from "../components/Terminal";

// The bar wears the colour of whatever land is passing under it.
const BARS: Record<string, string> = {
  home: "bg-ksrtc-red text-white", about: "bg-kerala-forest text-white", projects: "bg-kerala-navy text-white", services: "bg-kerala-yellow text-ink",
  experience: "bg-ksrtc-cream text-ink", airport: "bg-kerala-forest text-white", flight: "bg-kerala-blue text-white", arrival: "bg-canada-snow text-ink", canada: "bg-canada-snow text-ink", skills: "bg-kerala-blue text-white", education: "bg-kerala-sky text-ink", contact: "bg-kerala-night text-white",
};

export default function Nav({ projectCount, serviceCount }: { projectCount: number; serviceCount: number }) {
  const [active, setActive] = useState("home");
  const [under, setUnder] = useState("home");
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
    // A second line, right under the bar, decides which land the bar takes its colour from.
    const top = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setUnder(e.target.id)),
      { rootMargin: "-6% 0px -93% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => top.observe(s));
    return () => { io.disconnect(); top.disconnect(); };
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

  const bar = BARS[under] ?? "";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex h-[4.5rem] items-center justify-between px-[var(--gutter)] transition-colors duration-500 ${bar}`}
      >
        <a href="#home" className="pt-1 text-2xl font-black">ATHUL</a>
        <nav aria-label="Main" className="hidden items-center gap-[clamp(1.5rem,5.5vw,6rem)] md:flex">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id} className="group pt-1 text-lg font-semibold">
              <span className="link decoration-transparent" aria-current={active === l.id}>{l.label}</span>
              {l.count !== undefined && <span className="ml-1.5 text-[0.8em]">{l.count}</span>}
            </a>
          ))}
        </nav>
        <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="group -mr-2 grid h-11 w-[3.625rem] cursor-pointer place-items-center">
          <span className="grid w-[42px] justify-items-end gap-[9px]"><i className="h-[3px] w-full bg-current" /><i className="h-[3px] w-full bg-current transition-[width] duration-300 group-hover:w-2/3" /></span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-kerala-green-dark px-[var(--gutter)] pb-8 text-white [--line:rgb(255_255_255/0.5)]"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
              <span className="pt-1 text-2xl font-bold">Menu</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 relative h-11 w-[3.625rem] cursor-pointer">
                {/* The two bars fold into a cross */}
                {[1, -1].map((d) => (
                  <motion.i key={d} className="absolute top-1/2 left-2 h-[3px] w-[42px] bg-white" initial={{ y: d * -5.5, rotate: 0 }} animate={{ y: 0, rotate: d * 45 }} transition={{ duration: 0.4, delay: 0.3 }} />
                ))}
              </button>
            </div>
            <nav aria-label="All sections" className="my-auto grid py-6">
              {menu.map((l) => (
                <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="display py-1.5 text-[clamp(2.4rem,min(9vw,8svh),5rem)] transition-colors hover:text-kerala-yellow">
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
