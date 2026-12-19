"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Projects } from "../lib/supabase";

type Showcase = {
  showcase: Projects[];
};

function getProjectLink(project: Projects) {
  const links = [
    project.custom_link,
    project.live_url,
    project.github_url,
  ];

  for (const link of links) {
    const href = link?.trim();
    if (!href) continue;
    if (/^\/(?![\/\\])/.test(href)) {
      return href;
    }
    if (/^https?:\/\//i.test(href)) {
      return href;
    }
  }
  return "/projects";
}

export default function Highlights({
  showcase,
}: Showcase) {
  const [page, setPage] = useState(0);
  const swiped = useRef(false);
  const reduce = useReducedMotion();
  const count = showcase.length;
  if (!count) return null;

  const wrap = (index: number) => ((index % count) + count) % count;
  const current = wrap(page);
  const move = (direction: number) => { setPage((prev) => prev + direction); };
  const goToSlide = (index: number) => {
    const forward = wrap(index - current);
    move( forward > count / 2 ? forward - count : forward );
  };

  const slots = count === 1 ? [0] : count === 2 ? [0, 1] : [-1, 0, 1];
  const cardPose = (side: number, outside = false) => {
    const x = side * (outside ? 115 : 87);
    const tilt = -side * 36;
    const scale = side === 0 ? 1 : outside ? 0.74 : 0.82;

    return `translateX(${x}%) perspective(2000px) rotateY(${tilt}deg) scale(${scale})`;
  };

  return (
    <section id="highlights" aria-labelledby="highlights-title" aria-roledescription="carousel" tabIndex={-1}
      onKeyDown={(event) => {
        if (count < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

        event.preventDefault();
        const direction = event.key === "ArrowLeft" ? -1 : 1;
        const nextIndex = wrap(current + direction);
        const target = event.target as HTMLElement;
        if (target.closest("[data-slide-index]")) {
          event.currentTarget.querySelector<HTMLButtonElement>(`[data-slide-index="${nextIndex}"]`) ?.focus({ preventScroll: true });
        } else if (target.closest("article")) {
          event.currentTarget.focus({
            preventScroll: true,
          });
        }

        move(direction);
      }}
      className="relative isolate mx-auto w-full max-w-[1840px] overflow-hidden px-4 sm:px-6 lg:px-[3vw] py-16 md:py-20 lg:py-24 text-white"
    >

      <header className="relative text-center">
        <h2 id="highlights-title" className="text-[clamp(2rem,4vw,4rem)] font-bold leading-[1.06] tracking-tight">
          Project{" "}
          <span className="text-[#38adff]">highlights</span>
        </h2>
      </header>

      <div className="relative mt-9 lg:mt-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[28%] bottom-8 h-16 rounded-full bg-[#079cff]/10 blur-3xl"/>
        <motion.div className="relative mx-auto grid grid-cols-1 place-items-center select-none"
          style={{ touchAction: "pan-y pinch-zoom", }}
          onPointerDownCapture={() => { swiped.current = false; }}
          onClickCapture={(event) => {
            if (swiped.current && event.detail > 0) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
          onPan={(_, { offset }) => {
            if (Math.abs(offset.x) > 8) {
              swiped.current = true;
            }
          }}
          onPanEnd={(_, { offset, velocity }) => {
            if (count < 2 || Math.abs(offset.x) <= Math.abs(offset.y)) return;
            const swipeDistance = Math.abs(offset.x);
            const swipeVelocity = Math.abs(velocity.x);
            if (swipeDistance > 42 || (swipeDistance > 12 && swipeVelocity > 450)) {
              swiped.current = true;
              move(offset.x < 0 ? 1 : -1);
            }
          }}
        >

          <AnimatePresence initial={false}>
            {slots.map((side) => {
              const project = showcase[wrap(page + side)];
              const active = side === 0;
              const href = getProjectLink(project);
              const external = /^https?:\/\//i.test(href);

              return (
                <motion.article
                  key={page + side}
                  initial={{ transform: cardPose(side, true), opacity: 0, }}
                  animate={{ transform: cardPose(side), opacity: active ? 1 : 0.85, }}
                  exit={{ transform: cardPose(side, true), opacity: 0, }}
                  transition={{ duration: reduce ? 0 : 0.78, ease: [0.37, 0, 0.22, 1], }}
                  style={{ zIndex: active ? 2 : 1, }}
                  className={`relative col-start-1 row-start-1 h-full flex flex-col w-[88%] max-w-[clamp(380px,38vw,690px)] overflow-hidden rounded-xl border bg-[#101216] ${active ? `border-[#38adff]/60 shadow-[0_8px_30px_rgba(7,156,255,0.08)]` : `border-white/15`}`}
                >
                  <div className="relative w-full shrink-0 overflow-hidden bg-[#101216]">
                    {project.image_cover && (
                      <Image src={project.image_cover} alt="" width={1900} height={950} draggable={false} sizes="(max-width: 639px) 88vw, (max-width: 767px) 68vw, (max-width: 1023px) 41vw, 40vw" className="block w-full h-auto pointer-events-none select-none"/>
                    )}
                  </div>

                  <div className={`flex flex-1 items-center justify-between gap-4 px-4 py-4 md:px-5 md:py-5 lg:px-6 lg:py-5 transition-opacity duration-300 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0 min-[960px]:opacity-100"}`}>
                    <div className="min-w-0">
                      <h3 className="line-clamp-2 text-lg lg:text-[clamp(1.1rem,1.55vw,1.55rem)] font-semibold leading-tight tracking-tight text-white">{project.title}</h3>
                      <p className="mt-1 line-clamp-2 text-sm lg:text-base font-normal text-slate-300">{project.position || project.category}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className={`size-5 lg:size-6 shrink-0 transition-colors duration-300 ${active ? "text-[#38adff]" : "text-slate-300"}`}/>
                  </div>

                  {active ? (
                    <a href={href} draggable={false} target={ external ? "_blank" : undefined } rel={ external ? "noopener noreferrer" : undefined } aria-label={`View ${project.title} ${external ? "(opens in new tab)" : ""}`} className="absolute inset-0 rounded-2xl cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#38adff]"/>
                  ) : (
                    <button type="button" tabIndex={-1} aria-label={`Show ${project.title}`} onClick={() => move(side)} className="absolute inset-0 rounded-2xl cursor-pointer"/>
                  )}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {count > 1 && (
          <div className="mt-5 md:mt-7 flex items-center justify-center gap-3">
            <div className="flex flex-wrap items-center justify-center max-w-[60%]">
              {showcase.map((project, i) => (
                <button key={project.id} data-slide-index={i} type="button" aria-label={`Show ${project.title}`} aria-current={ i === current ? "true" : undefined} onClick={() => goToSlide(i)} className="grid place-items-center size-11 lg:size-8 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38adff]">
                  <motion.span
                    initial={false}
                    animate={{
                      scale: i === current ? 1.2 : 1,
                      backgroundColor: i === current ? "#38adff" : "#64748b",
                    }}
                    transition={{
                      duration: reduce ? 0 : 0.3,
                    }}
                    className="size-2.5 rounded-full"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="sr-only"  aria-live="polite"aria-atomic="true">{current + 1} of {count}{" — "}{showcase[current].title}</p>
      </div>

      <div className="mt-4 md:mt-7 flex justify-center lg:absolute lg:top-24 lg:right-[6vw] lg:mt-3">
        <Link href="/projects" className="group inline-flex items-center gap-2 min-h-11 py-2 text-sm lg:text-base font-medium text-slate-100 transition-colors duration-300 hover:text-[#38adff]">
          Explore all projects
          <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
        </Link>
      </div>
    </section>
  );
}