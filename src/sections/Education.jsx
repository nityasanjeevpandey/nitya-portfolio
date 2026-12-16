import { GraduationCap, MapPin, Calendar, BookOpenCheck } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { education } from "../data/content";

export default function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[10%] w-72 h-72 rounded-full bg-[#DDEBFA]/60 blur-3xl" />
      <div className="container-shell relative">
        <SectionHeading
          kicker="Education"
          title="Where I'm learning"
          description="Building a strong foundation in technology while exploring the creative side of development."
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative pl-8 md:pl-12">
            {/* timeline line */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-[#CBB8F2] via-[#E8CFE0] to-[#D4E6F7]"
            />

            {education.map((item, index) => (
              <Reveal key={index} delay={index * 0.1}>
                <div className="relative pb-2">
                  {/* dot */}
                  <div className="absolute -left-8 md:-left-12 top-1.5 flex items-center justify-center w-6 h-6 md:w-8 md:h-8 rounded-full bg-white border-2 border-[#CBB8F2] shadow-[0_0_0_6px_rgba(203,184,242,0.15)]">
                    <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#B9A5F5]" />
                  </div>

                  <div className="glass rounded-[28px] p-7 md:p-9 ml-2 md:ml-4">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                      <div className="flex items-start gap-4">
                        <span className="hidden sm:inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#F1EBFF] text-[#8A72D6] flex-shrink-0">
                          <GraduationCap size={26} />
                        </span>
                        <div>
                          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A84E0] mb-2">
                            Bachelor&apos;s Degree
                          </p>
                          <h3 className="font-display text-2xl md:text-3xl text-ink leading-tight">
                            {item.degree}
                          </h3>
                          <p className="mt-2 text-base md:text-lg text-ink-muted font-medium">
                            {item.institution}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-white/80 text-sm text-ink-muted font-medium">
                        <Calendar size={15} className="text-[#B9A5F5]" />
                        {item.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-6 text-sm text-ink-soft">
                      <span className="inline-flex items-center gap-2">
                        <MapPin size={15} className="text-[#D0A6C2]" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <BookOpenCheck size={15} className="text-[#A9C8E8]" />
                        Information Technology
                      </span>
                    </div>

                    <p className="text-ink-muted leading-relaxed mb-6">
                      {item.note}
                    </p>

                    <div className="grid sm:grid-cols-3 gap-3">
                      {item.highlights.map((h, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 bg-white/55 border border-white/80 rounded-2xl px-4 py-3"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C7B2EE] flex-shrink-0" />
                          <span className="text-sm text-ink-muted leading-snug">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
