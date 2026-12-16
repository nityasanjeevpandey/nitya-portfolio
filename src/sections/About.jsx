import { GraduationCap, Building2, Compass, Sparkles, MapPin } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { about, site } from "../data/content";

const iconMap = { GraduationCap, Building2, Compass, Sparkles };

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div aria-hidden="true" className="pointer-events-none absolute top-10 right-0 w-72 h-72 rounded-full bg-[#F9DEEA]/60 blur-3xl" />
      <div className="container-shell relative">
        <SectionHeading
          kicker="About Me"
          title="A little about me"
          description="A curious mind, a creative heart, and a love for building things that feel good to use."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left: story */}
          <Reveal>
            <div className="glass rounded-[28px] p-8 md:p-10">
              <p className="font-display text-2xl md:text-3xl text-ink leading-snug mb-6">
                Designing with empathy,
                <span className="text-[#9A84E0]"> building with purpose.</span>
              </p>
              <p className="text-ink-muted leading-relaxed text-[1.02rem] mb-6">
                {about.lead}
              </p>
              <p className="text-ink-muted leading-relaxed text-[1.02rem] mb-8">
                I believe the best digital products are the ones that feel effortless — where thoughtful design meets clean, reliable code. That's the kind of work I want to create.
              </p>
              <div className="inline-flex items-center gap-2 text-sm text-ink-soft bg-white/60 px-4 py-2.5 rounded-full border border-white/80">
                <MapPin size={16} className="text-[#B9A5F5]" />
                <span>{site.location}</span>
              </div>
            </div>
          </Reveal>

          {/* Right: info cards + stats */}
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {about.cards.map((card, i) => {
                const Icon = iconMap[card.icon] || Sparkles;
                const tones = [
                  "bg-[#F1EBFF] text-[#8A72D6]",
                  "bg-[#FCEEF5] text-[#D08AAF]",
                  "bg-[#EDF6FD] text-[#7AAED8]",
                  "bg-[#FFF3EC] text-[#D89F7A]",
                ];
                return (
                  <Reveal key={card.label} delay={i * 0.06}>
                    <div className="glass rounded-2xl p-5 h-full hover:-translate-y-1 transition-transform duration-300">
                      <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4 ${tones[i % tones.length]}`}>
                        <Icon size={20} />
                      </div>
                      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-ink-soft mb-1.5">
                        {card.label}
                      </p>
                      <p className="text-[0.98rem] font-medium text-ink leading-snug">
                        {card.value}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1}>
              <div className="glass rounded-2xl p-6 md:p-7">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-ink-soft mb-5">
                  At a glance
                </p>
                <div className="grid grid-cols-3 gap-4 divide-x divide-[#E9E1F5]">
                  {about.stats.map((stat) => (
                    <div key={stat.label} className="text-center px-2">
                      <p className="font-display text-3xl md:text-4xl text-[#7A5FC8] mb-1">
                        {stat.value}
                      </p>
                      <p className="text-xs md:text-sm text-ink-soft font-medium leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[11px] text-[#9A93A8] text-center">
                  * Stats are personal milestones and can be updated in <code className="font-mono text-[10px]">src/data/content.js</code>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
