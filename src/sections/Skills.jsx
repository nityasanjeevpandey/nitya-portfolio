import {
  Code2, Palette, Braces, Atom, Coffee, Boxes, Hexagon, Cylinder, Zap,
  Layers, Smartphone, GitBranch, Code, PenTool, Layout, Server, Database, Wrench, Terminal, HardDrive, Workflow,
} from "lucide-react";
import { GithubIcon } from "../components/BrandIcons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { skillCategories } from "../data/content";

const iconMap = {
  Code2, Palette, Braces, Atom, Coffee, Boxes, Hexagon, Cylinder, Zap,
  Layers, Smartphone, GitBranch, Github: GithubIcon, Code, PenTool, Layout, Server, Database, Wrench, Terminal, HardDrive, Workflow,
};

const toneStyles = {
  lavender: {
    badge: "bg-[#F1EBFF] text-[#8A72D6]",
    chip: "hover:border-[#D7C9F5] hover:bg-[#FAF8FF]",
    dot: "bg-[#CBB8F2]",
  },
  pink: {
    badge: "bg-[#FCEEF5] text-[#D08AAF]",
    chip: "hover:border-[#F2D3E3] hover:bg-[#FFF9FC]",
    dot: "bg-[#F0C6DA]",
  },
  blue: {
    badge: "bg-[#EDF6FD] text-[#6FA7D6]",
    chip: "hover:border-[#D4E8F8] hover:bg-[#F8FCFF]",
    dot: "bg-[#BBD9F2]",
  },
  peach: {
    badge: "bg-[#FFF3EC] text-[#D89F7A]",
    chip: "hover:border-[#F5DCCB] hover:bg-[#FFFAF7]",
    dot: "bg-[#F3D2BD]",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div aria-hidden="true" className="pointer-events-none absolute top-20 left-[-5%] w-80 h-80 rounded-full bg-[#DDEBFA]/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-10 right-[-5%] w-72 h-72 rounded-full bg-[#F3DDEC]/60 blur-3xl" />
      <div className="container-shell relative">
        <SectionHeading
          kicker="My Toolkit"
          title="Skills & technologies"
          description="The tools and technologies I use to bring ideas to life — and the ones I'm growing with every day."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const tone = toneStyles[cat.tone] || toneStyles.lavender;
            const CatIcon = iconMap[cat.icon] || Code2;
            return (
              <Reveal key={cat.title} delay={i * 0.06}>
                <div className="glass rounded-[26px] p-6 md:p-7 h-full hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex items-center gap-4 mb-6">
                    <span className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${tone.badge}`}>
                      <CatIcon size={22} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-ink leading-tight">{cat.title}</h3>
                      <p className="text-xs text-ink-soft mt-0.5">{cat.skills.length} skills</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {cat.skills.map((skill) => {
                      const SkillIcon = iconMap[skill.icon] || Code2;
                      return (
                        <div
                          key={skill.name}
                          className={`group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/65 border border-white/80 text-ink-muted shadow-[0_2px_8px_rgba(120,100,170,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(120,100,170,0.08)] ${tone.chip}`}
                        >
                          <span className="text-[#8A7AAA] group-hover:text-[#6F59C9] transition-colors">
                            <SkillIcon size={16} />
                          </span>
                          <span className="text-sm font-medium text-ink">{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}

          {/* A small personal note card to fill the grid nicely */}
          <Reveal delay={skillCategories.length * 0.06}>
            <div className="rounded-[26px] p-7 h-full border border-dashed border-[#D9CCEC] bg-white/30 flex flex-col justify-center">
              <p className="font-display text-2xl text-ink mb-3">Always learning.</p>
              <p className="text-ink-muted leading-relaxed text-[0.95rem] mb-5">
                I'm constantly exploring new tools, frameworks, and better ways to build. This toolkit keeps growing.
              </p>
              <div className="flex items-center gap-2 text-sm text-[#8A72C8] font-medium">
                <span className="inline-block w-8 h-px bg-[#CBB8F2]" />
                <span>Growth mindset</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
