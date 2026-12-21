import Image from "next/image";
import Link from "next/link";
import { supabase, Projects, Experiences } from "@/src/lib/supabase";
import InteractiveBadge from "@/src/components/InteractiveBadge"
import GlowCursor from "@/src/components/cursor/CursorWrapper"
import Highlights from '../components/Highlights';
import Timeline from '../components/Timeline'
import { ArrowRight, ArrowDown, ArrowUpRight, } from "lucide-react";

export const metadata = { alternates: { canonical: "/", }, };
export const revalidate = 60;

export default async function Home() {
  const [projectsRes, experiencesRes] = await Promise.all([
    supabase.from('projects').select('*').order('created_at').eq('showcase', true),
    supabase.from('experiences').select('*').order('created_at'),
  ])
  if (projectsRes.error) {
    console.error('Error fetching projects:', projectsRes.error);
  }
  if (experiencesRes.error) {
    console.error('Error fetching experiences:', experiencesRes.error);
  }

  const resumeUrl = "";
  const projects = (projectsRes.data as Projects[]) || [];
  const experiences = (experiencesRes.data as Experiences[]) || [];

  const expertise = [
    { category: "AI & ML", items: ["ML pipelines", "AI applications",],},
    { category: "Web Engineering", items: ["Next.js", "React", "Tailwind CSS", "Laravel",],},
    { category: "Programming", items: ["C++", "C", "Java",],},
  ];

  const contacts = [
    { name: "LinkedIn", icon: "/icons/linkedin.svg", href: "https://www.linkedin.com/in/ibnuzaidan",},
    { name: "WhatsApp", icon: "/icons/wa.svg", href: "https://wa.me/6282325299550",},
    { name: "Instagram", icon: "/icons/ig.svg", href: "https://www.instagram.com/ibnu_zaidanj",},
  ];

  return (
    <>
      <main className="bg-dark">
        <GlowCursor>
          <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden text-white">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_78%,#5f8bff20,transparent_48%)] lg:bg-[radial-gradient(ellipse_at_76%_48%,#5f8bff22,transparent_45%)]"/>
            <div className="mx-auto grid min-h-svh max-w-[1600px] grid-rows-[auto_1fr] px-6 sm:px-10 lg:grid-cols-[55%_45%] lg:grid-rows-1 lg:px-[6vw]">
              <div className="relative order-2 lg:order-1 z-10 self-center pb-10 sm:pb-20 lg:py-32">
                <p className="flex items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#99b6ff]">
                  Full-stack
                  <ArrowRight size={15} aria-hidden />
                  AI Engineering
                </p>

                <h1 id="hero-title" className="mt-6 text-[clamp(1.75rem,9.8vw,4.75rem)] lg:text-[clamp(3rem,5.05vw,5.1rem)] leading-[1.04] font-semibold tracking-[-0.065em]">
                  Building intelligent{" "}
                  <span className="block text-[#99b6ff]">software.</span>
                </h1>

                <p className="mt-7 text-xl sm:text-2xl font-medium tracking-tight">Ibnu Zaidan Akbar</p>
                <p className="mt-2 max-w-[34ch] text-base sm:text-lg leading-relaxed text-zinc-400">Turning ideas into intelligent, real-world systems.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
                  <Link href={experiences.length ? "#journey" : "/projects"} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-5 text-zinc-950 transition-colors hover:bg-[#c8d7ff]">
                    {experiences.length ? "Explore my journey" : "Explore my projects"}
                    <ArrowDown size={16} aria-hidden />
                  </Link>

                  <a href={resumeUrl || "https://www.linkedin.com/in/ibnuzaidan"} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-[#99b6ff]">
                    {resumeUrl ? "View résumé" : "View LinkedIn"}
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                </div>
              </div>

              <div className="relative order-1 lg:order-2 min-h-[clamp(18rem,48svh,28rem)] lg:min-h-[48rem]">
                <div className="absolute inset-x-0 top-0 bottom-0 mx-auto max-w-[26rem] overflow-hidden lg:-inset-x-[10%] lg:bottom-20 lg:max-w-none">
                  {/* <InteractiveBadge /> */}
                </div>
              </div>
            </div>
          </section>

          <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[1600px] scroll-mt-24 px-6 sm:px-10 lg:px-[3.25vw] text-zinc-100">
            <div className="grid gap-7 sm:gap-10 border-y border-white/30 py-5 sm:py-6 lg:grid-cols-[57%_43%] lg:gap-0 lg:rounded-2xl lg:border lg:border-slate-500/60 lg:bg-[#060b12]/60 lg:px-[2.3vw] lg:py-7">
              <div className="grid grid-cols-[clamp(5.5rem,28vw,6.75rem)_minmax(0,1fr)] content-center items-center gap-x-4 gap-y-3 sm:gap-x-6 lg:grid-cols-[39%_1fr] lg:items-start lg:pr-[2.3vw]">
                <h2 id="about-title" className="col-span-2 flex items-center gap-4 text-sm font-medium tracking-wider uppercase lg:col-span-1 lg:col-start-2 lg:row-start-1">
                  About me
                  <span className="hidden lg:block h-px flex-1 bg-white/45" aria-hidden/>
                </h2>

                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_35%,#49647d,#172638)] lg:aspect-square lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
                  <Image src="/foto2.webp" alt="Ibnu Zaidan Akbar" fill sizes="(min-width: 1600px) 285px, (min-width: 1024px) 18vw, 108px" className="origin-top object-cover object-top lg:scale-[1.4]"/>
                </div>

                <div className="contents lg:block lg:min-w-0">
                  <p className="min-w-0 self-center text-[clamp(1.25rem,6.2vw,2rem)] lg:text-[clamp(1.75rem,2.75vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.04em]">
                    Hi, I&apos;m Ibnu<br />Zaidan{" "}
                    <span className="text-[#38adff]">Akbar.</span>
                  </p>
                  <p className="col-span-2 text-sm sm:text-base lg:mt-3 lg:max-w-[44ch] lg:text-[clamp(0.875rem,1.2vw,1.125rem)] leading-relaxed text-slate-300">
                    I started by building web applications. Now, I&apos;m exploring how to make them smarter. As an Informatics Engineering student at Universitas Padjadjaran, I combine{" "}
                    <span className="font-medium text-white">full-stack development, AI, and IoT</span>{" "}
                    to build practical solutions for people and communities.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:gap-5 lg:border-l lg:border-white/40 lg:pl-[2.3vw]">
                <h2 className="flex items-center gap-4 text-sm font-medium tracking-wider uppercase">
                  Technical expertise
                  <span className="hidden lg:block h-px flex-1 bg-white/45" aria-hidden/>
                </h2>

                <dl className="flex flex-1 flex-col justify-evenly gap-4 lg:gap-5">
                  {expertise.map(({ category, items }) => (
                    <div key={category} className="grid items-center gap-2 min-[375px]:grid-cols-[30%_1fr]">
                      <dt className="text-sm sm:text-base lg:text-[clamp(0.875rem,1.2vw,1.125rem)] font-medium">{category}</dt>
                      <dd className="flex flex-wrap gap-2">
                        {items.map((item) => (
                          <span key={item} className="rounded-lg border border-slate-500/50 bg-linear-to-b from-slate-700/25 to-slate-900/30 px-2.5 py-1.5 xl:px-3 text-xs sm:text-sm lg:text-xs xl:text-sm whitespace-nowrap transition-all duration-300 ease-out hover:border-[#38adff]/70 hover:bg-[#38adff]/10 hover:text-[#7ccaff] hover:shadow-[0_0_16px_rgba(56,173,255,0.12)]">
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          <Timeline itemTimeline={experiences}/>
        </GlowCursor>
        
        <Highlights showcase={projects}/>
      </main>

      <footer id="contact" className="bg-dark text-zinc-100">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-[6vw]">
          <nav aria-label="Contact" className="flex flex-col items-start py-5 sm:flex-row sm:items-center sm:justify-center sm:gap-12 sm:py-7">
            {contacts.map(({ name, icon, href }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 rounded-sm text-sm transition-colors duration-200 hover:text-[#38adff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38adff]">
                <span aria-hidden="true" className="size-[18px] sm:size-5 shrink-0 bg-current" style={{ mask: `url(${icon}) center / contain no-repeat`, }}/>
                {name}
                <span className="sr-only">{" "}(opens in a new tab)</span>
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-end gap-x-3 pb-4 sm:pb-5 text-[11px] sm:text-xs text-zinc-400">
            <Link href="#home" className="inline-flex min-h-11 items-center gap-1 rounded-sm transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38adff]">
              Back to top <ArrowDown aria-hidden="true" className="size-3.5 rotate-180"/>
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}