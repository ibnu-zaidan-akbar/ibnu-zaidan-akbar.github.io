import Image from "next/image";
import { supabase, Projects, Experiences } from "@/src/lib/supabase";
import InteractiveBadge from "@/src/components/InteractiveBadge"
import GlowCursor from "@/src/components/cursor/CursorWrapper"
import PanoramaSlider from '../components/PanoramaSlider';
import Timeline from '../components/Timeline'
import { ArrowRight, ArrowDown, ArrowUpRight, Move, } from "lucide-react";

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

  const skill = [
    { id: 1, src:"/logo/nextjs.svg", xlWidth: 103, xlHeight:  84, size: "xl:w-[103px] xl:h-[84px] lg:w-[83px] w-[64px] h-[52px]"},
    { id: 2,src: "/logo/tailwind.svg", xlWidth: 100, xlHeight:  77, size: "xl:w-[100px] xl:h-[77px] lg:w-[80px] w-[60px] h-[44px]"},
    { id: 3, src: "/logo/react.svg", xlWidth: 103, xlHeight:  93, size: "xl:w-[103px] xl:h-[93px] lg:w-[83px] w-[60px] h-[60px]"},
    { id: 4, src: "/logo/c++.svg", xlWidth: 93, xlHeight:  93, size: "xl:w-[93px] xl:h-[93px] w-[60px] h-[60px]"},
    { id: 5, src: "/logo/c.svg", xlWidth: 103, xlHeight: 103, size: "xl:w-[103px] xl:h-[103px] w-[68px] h-[68px]"},
    { id: 6, src: "/logo/java.svg", xlWidth: 77, xlHeight: 103, size: "xl:w-[77px] xl:h-[103px] w-[48px] h-[68px]"},
    { id: 7,src: "/logo/laravel.svg", xlWidth: 103, xlHeight:  83, size: "xl:w-[103px] xl:h-[83px] w-[80px] h-[56px]"}
  ];

  const icon = [
    { id: 1, src: "/icons/wa.svg", width: 60, height: 60, size: "w-[40px] h-[40px] lg:h-[50px] lg:w-[50px] xl:h-[60px] xl:w-[60px]", objective: "https://wa.me/6282325299550"},
    { id: 2, src: "/icons/ig.svg", width: 60, height: 60, size: "w-[40px] h-[40px] lg:h-[50px] lg:w-[50px] xl:h-[60px] xl:w-[60px]", objective: "https://www.instagram.com/ibnu_zaidanj"},
    { id: 3, src: "/icons/linkedin.svg", width: 60, height: 60, size: "w-[40px] h-[40px] lg:h-[50px] lg:w-[50px] xl:h-[60px] xl:w-[60px]", objective: "https://www.linkedin.com/in/ibnuzaidan"}
  ];

  return (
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
                <a href={experiences.length ? "#journey" : "/projects"} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-5 text-zinc-950 transition-colors hover:bg-[#c8d7ff]">
                  {experiences.length ? "Explore my journey" : "Explore my projects"}
                  <ArrowDown size={16} aria-hidden />
                </a>

                <a href={resumeUrl || "https://www.linkedin.com/in/ibnuzaidan"} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-[#99b6ff]">
                  {resumeUrl ? "View résumé" : "View LinkedIn"}
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            </div>

            <div className="relative order-1 lg:order-2 min-h-[28rem] lg:min-h-[48rem]">
              <div className="absolute inset-x-0 top-0 bottom-0 mx-auto max-w-[26rem] overflow-hidden lg:-inset-x-[10%] lg:bottom-20 lg:max-w-none">
                <InteractiveBadge />
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-4 md:py-12 md:h-screen grid grid-cols-1 lg:grid-cols-[60%_40%] text-white">
          <div className="md:py-12 lg:py-0 px-12 w-full flex flex-col gap-4 bg-transparent">
            <p className="indent-10 text-[14px] md:text-[18px] lg:text-[16px] xl:text-[20px] text-justify lg:text-start leading-tight">
              I used to build scalable platforms. Now, I'm teaching them how to think. Hello, I am <b>Ibnu Zaidan Akbar</b>. As an Informatics Engineering student from Universitas Padjadjaran evolving from a Full-Stack Developer into an <b>AI Engineer</b>, I operate at the exact intersection of robust software architecture and data-driven intelligence. 
              I am driven by the challenge of turning complex ideas into digital products that are not only intuitive and efficient but also predictive. Having mastered the art of building scalable applications, my focus is now on designing ML pipelines and intelligent algorithms that solve real-world problems. 
              For me, it's no longer just about writing code that works, but it's about deploying intelligent solutions that learn, adapt, and deliver a purposeful impact for users.
            </p>
            <div className="flex flex-col gap-2">
              <span className="text-[24px] md:text-[30px] lg:text-[28px] xl:text-[42px] font-semibold">Skills</span>
              <div className="flex flex-wrap gap-y-4 gap-x-8 w-full justify-center lg:justify-start">
                {skill.map((item) => (
                  <Image
                    key={item.id} src={item.src}
                    width={item.xlWidth} height={item.xlHeight}
                    alt="logo" className={"hover:grayscale-0 transition-all " + item.size}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="hidden lg:block relative md:p-12 lg:p-0 w-full flex items-center bg-transparent w-fit h-full">
            <Image src="/foto2.png" alt="foto" fill priority className=" object-contain"/>
          </div>
        </section>
      </GlowCursor>

      <div id="journey">
        <Timeline itemTimeline={experiences}/>
      </div>
      
      <PanoramaSlider showcase={projects}/>

      <section className="flex flex-col pb-8 pt-6 lg:pb-12 gap-2 lg:gap-4">
        <span className="text-[24px] md:text-[24px] lg:text-[28px] xl:text-[36px] font-semibold text-white text-center">Contacts</span>
        <div className="flex flex-wrap gap-x-4 md:gap-x-8 md:gap-y-4 w-full justify-center">
          {icon.map((item) => (
            <a key={item.id} href={item.objective} target="_blank">
              <Image
                width={item.width} height={item.height}
                src={item.src} alt="icon" className={"" + item.size}
              />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}