import { Palette, Film, Pencil, Trophy, Music2, BookOpen, Languages, Heart } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { beyondCoding } from "../data/content";

const iconMap = { Palette, Film, Pencil, Trophy, Music2, BookOpen, Languages, Heart };

export default function BeyondCoding() {
  return (
    <section id="beyond" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#ECDFF6]/50 blur-3xl" />
      <div className="container-shell relative">
        <SectionHeading
          kicker="Beyond Coding"
          title="The person behind the code"
          description="When I'm not building with code, you'll find me exploring creativity in many other forms."
        />

        <div className="flex flex-wrap justify-center gap-4 md:gap-5 max-w-4xl mx-auto">
          {beyondCoding.map((item, i) => {
            const Icon = iconMap[item.icon] || Heart;
            return (
              <Reveal key={item.name} delay={i * 0.05} y={18}>
                <div
                  className="group flex items-center gap-3 px-5 py-4 rounded-2xl border border-white/80 shadow-[0_4px_14px_rgba(120,100,170,0.05)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(120,100,170,0.1)] transition-all duration-300"
                  style={{ backgroundColor: item.color }}
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/70 text-[#7A659B] group-hover:scale-110 transition-transform duration-300">
                    <Icon size={20} />
                  </span>
                  <span className="text-sm md:text-[0.95rem] font-medium text-ink pr-1">
                    {item.name}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 max-w-2xl mx-auto text-center">
            <p className="font-display text-2xl md:text-3xl text-ink leading-snug">
              "Creativity is intelligence
              <span className="text-[#9A84E0] italic"> having fun.</span>"
            </p>
            <p className="mt-3 text-sm text-ink-soft">— Albert Einstein</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
