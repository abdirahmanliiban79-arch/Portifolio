"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/cn";
import { Container, Heading } from "@/components/ui/Section";
import { ToolLogo } from "@/components/ui/ToolLogo";
import { WipeReveal } from "@/components/motion/WipeReveal";
import { skillGroups } from "@/data/skills";

const ease = [0.16, 1, 0.3, 1] as const;

export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const active = skillGroups[activeIndex];

  // Spotlight follows the mouse via CSS variables, so no React re-render per move
  function onPanelMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse" || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    panelRef.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    panelRef.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  function select(index: number) {
    const next = (index + skillGroups.length) % skillGroups.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowDown: activeIndex + 1,
      ArrowRight: activeIndex + 1,
      ArrowUp: activeIndex - 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: skillGroups.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      select(keys[event.key]);
    }
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="overflow-hidden py-24 lg:py-32">
      <Container>
      <Heading
        id="skills-title"
        title="The tools I build with"
        lead="Choose an area to see what I use."
      />

      <WipeReveal>
        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Category tabs: horizontal scroll on mobile, vertical list on desktop */}
          <div
            role="tablist"
            aria-label="Skill categories"
            onKeyDown={onKeyDown}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {skillGroups.map((group, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={group.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`skills-tab-${group.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group relative flex shrink-0 items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-colors duration-300 lg:px-5 lg:py-4",
                    selected
                      ? "border-gold/40 text-ivory"
                      : "border-white/[0.06] text-secondary hover:border-white/15 hover:text-ivory",
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: "spring", stiffness: 260, damping: 30, mass: 0.9 }}
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gold/[0.14] to-gold/[0.02]"
                    />
                  ) : null}
                  <span className="relative text-lg font-medium whitespace-nowrap lg:text-xl">
                    {group.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active category panel */}
          <div
            ref={panelRef}
            id="skills-panel"
            role="tabpanel"
            aria-labelledby={`skills-tab-${active.id}`}
            onPointerMove={onPanelMove}
            className="group/panel relative min-h-[24rem] overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-raised/60 p-6 sm:p-10 lg:col-span-8"
          >
            {/* Cursor spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100"
              style={{
                background:
                  "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgb(219 165 69 / 0.09), transparent 65%)",
              }}
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(6px)" }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease }}
                className="relative"
              >
                <h3 className="display text-4xl text-ivory sm:text-6xl">
                  {active.title}
                </h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-secondary">{active.capability}</p>

                <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {active.items.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(4px)" }}
                      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.5, delay: 0.08 + index * 0.04, ease }}
                      className="group relative flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 transition-[border-color,background-color] duration-300 hover:border-gold/40 hover:bg-gold/[0.05]"
                    >
                      <ToolLogo
                        name={item}
                        className="text-gold transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:text-gold"
                      />
                      <span className="font-medium text-ivory">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </WipeReveal>
      </Container>
    </section>
  );
}
