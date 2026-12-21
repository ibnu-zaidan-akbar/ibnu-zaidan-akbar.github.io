"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, } from "framer-motion";
import type { Experiences } from "../lib/supabase";
type Props = { itemTimeline: Experiences[]; };

export default function PinnedTimeline({
  itemTimeline,
}: Props) {
  const track = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  const distance = useMotionValue(0);
  const reduce = useReducedMotion();
  const smoothDistance = useSpring(distance, { stiffness: 180, damping: 30, mass: 0.8, restDelta: 0.1, });

  const [{ index, direction }, setStep] = useState({ index: 0, direction: 1,});
  const count = itemTimeline.length;
  const [pinned, setPinned] = useState(false);
  const [compact, setCompact] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useLayoutEffect(() => {
    const root = track.current;
    const box = panel.current;
    const rows = list.current;
    if (!root || !box || !rows || !count) return;
    const desktop = window.matchMedia("(min-width: 48rem)");

    const grid = box.firstElementChild as HTMLElement;
    const left = grid.firstElementChild as HTMLElement;
    const items = Array.from(rows.children) as HTMLElement[];

    const heads = items.map((el) => el.querySelector<HTMLElement>("[data-head]")!);
    const texts = items.map((el) => el.querySelector<HTMLElement>("[data-detail]"));
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const padding = (el: HTMLElement) => {
      const css = getComputedStyle(el);
      return (parseFloat(css.paddingTop) + parseFloat(css.paddingBottom));
    };

    let frame = 0;
    let step = 0;
    let travel = 0;
    let pinTop = 0;
    let lead = 0;
    let stops: number[] = [];

    function update() {
      frame = 0;
      if (!root || !rows) return;

      const last = count - 1;
      let offsets: number[] = [];
      let raw = 0;
      let y = 0;

      if (travel) {
        const top = root.getBoundingClientRect().top;
        raw = last * clamp((pinTop + lead - top) / (travel + lead));
        const i = Math.min(Math.floor(raw), last - 1);
        y = stops[i] + (stops[i + 1] - stops[i]) * (raw - i);
      } else {
        const top = rows.getBoundingClientRect().top;
        offsets = items.map((item) => item.offsetTop);
        const focusY = window.innerHeight * (desktop.matches ? 0.5 : 0.38);
        y = Math.max(0, Math.min(offsets[last], focusY - top - 12));
        while (raw < last && y >= offsets[raw + 1]) {
          raw++;
        }

        if (raw < last) {
          raw += (y - offsets[raw]) / Math.max(1, offsets[raw + 1] - offsets[raw]);
        }
      }

      const prev = step;
      while (step < last && raw >= step + 0.58) {
        step++;
      }

      while (step > 0 && raw <= step - 0.58) {
        step--;
      }

      if (prev !== step) {
        setStep({
          index: step,
          direction: step > prev ? 1 : -1,
        });
      }

      const snapToStep = !desktop.matches || reduce;
      distance.set(snapToStep ? (offsets[step] ?? y) : y);
    }

    const measure = () => {
      let base = 0;
      stops = items.map((item, i) => {
        const start = base;
        base += heads[i].getBoundingClientRect().height + padding(item);
        return start;
      });
      
      const slot = Math.max(0, ...texts.map((p) => p?.getBoundingClientRect().height ?? 0));
      const listHeight = Math.ceil(base + slot);
      const h = Math.ceil(padding(box) + padding(grid) + Math.max(left.getBoundingClientRect().height, listHeight));
      const vh = window.innerHeight;
      const pin = !showAll && !reduce && count > 1 && desktop.matches && h + 32 <= vh;

      pinTop = pin ? Math.floor((vh - h) / 2) : 0;
      travel = pin ? Math.round(vh * 0.45 * (count - 1)) : 0;
      lead = pin ? vh * 0.12 : 0;
      rows.style.height = pin ? `${listHeight}px` : "";
      box.style.top = pin ? `${pinTop}px` : "auto";
      root.style.height = pin ? `${h + travel}px` : "";
      const firstDotOffset = rows.getBoundingClientRect().top - root.getBoundingClientRect().top + 12;
      const mobileMargin = Math.max(0, vh * 0.38 - firstDotOffset);
      root.style.scrollMarginTop = `${ desktop.matches ? pinTop + lead : mobileMargin}px`;
      
      setPinned(pin);
      setCompact(!desktop.matches);
      cancelAnimationFrame(frame);
      update();
    };

    const scroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(left);
    heads.forEach((el) => {
      observer.observe(el);
    });

    texts.forEach((el) => {
      if (el) observer.observe(el);
    });

    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scroll, {
      passive: true,
    });

    setStep({
      index: 0,
      direction: 1,
    });

    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scroll);

      rows.style.height = "";
      box.style.top = "";
      root.style.height = "";
      root.style.scrollMarginTop = "";
    };
  }, [count, distance, reduce, itemTimeline, showAll]);

  if (!count) return null;
  const active = Math.min(index, count - 1);
  const year = itemTimeline[active].year;
  const number = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="journey" ref={track} aria-labelledby="journey-title" className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-[3.25vw] text-zinc-100">
      <div ref={panel} className="pt-6 pb-2 md:sticky md:py-4" style={{ overflowAnchor: "none" }}>
        <div className="grid items-center gap-5 md:py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-6 lg:px-[5vw] lg:py-12">
          <div>
            <h2 id="journey-title" className="text-sm font-semibold tracking-[0.12em] text-[#38adff] uppercase">My Journey</h2>
            <button type="button" aria-pressed={showAll} onClick={() => setShowAll((prev) => !prev)} className="hidden md:block sr-only focus:not-sr-only focus:mt-3 focus:text-sm focus:text-[#38adff]">Show all descriptions</button>
            {!compact && (
              <div className="hidden md:block">
                <p className="mt-4 text-[clamp(2rem,4vw,4rem)] leading-[1.04] font-bold tracking-tight">Let&apos;s go back<br />in time.</p>
                <div aria-hidden="true" className="mt-3 flex w-fit text-[clamp(4rem,25vw,7rem)] md:text-[clamp(5rem,10.5vw,10rem)] font-extrabold leading-none tabular-nums">
                  {String(year).split("").map((digit, place) => (
                    <span key={place} className="relative block h-[1em] w-[1ch] overflow-hidden">
                      <AnimatePresence initial={false} custom={direction}>
                        <motion.span key={digit} custom={direction} initial={reduce ? false : "enter"} exit="exit" className="absolute inset-0 bg-linear-to-b from-[#079cff] to-[#95d9ff] bg-clip-text text-transparent"
                          variants={{
                            enter: (d: number) => ({ y: `${d * 80}%`, opacity: 0, }),
                            exit: (d: number) => ({ y: `${-d * 80}%`, opacity: 0,}),
                          }}
                          animate={{ y: "0%", opacity: 1, }}
                          transition={{
                            duration: reduce ? 0 : 0.65,
                            ease: [0.45, 0, 0.2, 1],
                          }}
                        >
                          {digit}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  ))}
                </div>

                <div aria-hidden="true" className="mt-4 flex max-w-xs items-center gap-5 font-mono text-sm">
                  <span className="text-slate-400">
                    <span className="text-[#38adff]">{number(active + 1)}</span>
                    {" / "}
                    {number(count)}
                  </span>

                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-700">
                    <div className="h-full rounded-full bg-[#38adff] motion-safe:transition-[width]"
                      style={{
                        width:
                          ((active + 1) / count) * 100 + "%",
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <ol ref={list} className="relative">
              {itemTimeline.map((item, i) => (
                <li key={item.id} aria-current={ i === active ? "step" : undefined } className="relative pb-6 pl-7 md:pl-10 last:pb-0 lg:pb-8 lg:pl-14">
                  {i < count - 1 && (
                    <span aria-hidden="true" className="absolute top-[12px] left-2 h-full w-px bg-slate-600"/>
                  )}

                  <span aria-hidden="true" className="absolute top-[12px] left-2 size-2.5 md:size-3 -translate-1/2 rounded-full bg-slate-400"/>
                  <div data-head>
                    <h3 className={`text-base lg:text-xl font-semibold leading-6 tracking-tight transition-colors duration-300 md:duration-500 motion-reduce:transition-none ${i === active ? "text-[#38adff]" : "text-white"}`}>{item.role}</h3>
                    <p className="mt-1 text-sm lg:text-base font-medium text-slate-300">{item.company}</p>
                    <p className="mt-1 text-xs lg:text-sm font-normal tracking-wide text-slate-400">{item.start_date} — {item.end_date || "Present"}</p>
                  </div>

                  {item.description && (
                    <div style={{ display: "grid", gridTemplateRows: !pinned || i === active ? "1fr" : "0fr", opacity: !pinned || i === active ? 1 : 0, transition: pinned && !reduce ? `grid-template-rows 420ms cubic-bezier(.4,0,.2,1), opacity 260ms ease` : "none", }}>
                      <div style={{ minHeight: 0, overflow: "hidden", }}>
                        <p data-detail style={{ overflowWrap: "anywhere" }} className="w-full max-w-[72ch] pt-2 text-sm leading-[1.45] md:pt-3 md:leading-relaxed lg:text-[15px] text-slate-400 text-pretty">{item.description}</p>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ol>

            <motion.div aria-hidden="true" style={{ height: reduce ? distance : smoothDistance, }} className="pointer-events-none absolute top-[12px] left-2 w-0.5 -translate-x-1/2 bg-[#38adff]">
              <span className="absolute top-full left-1/2 size-3 -translate-1/2 rounded-full bg-[#38adff] md:size-4 md:border-2 md:border-[#18aaff] md:bg-white md:shadow-[0_0_16px_#009dff]"/>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}