import { Workflow, PenTool, FileText, Target, Award } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { certifications } from "../data/content";

const iconMap = { Workflow, PenTool, FileText, Target, Award };

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad relative">
      <div aria-hidden="true" className="pointer-events-none absolute top-10 right-[8%] w-64 h-64 rounded-full bg-[#F5DFEA]/60 blur-3xl" />
      <div className="container-shell relative">
        <SectionHeading
          kicker="Growth & Learning"
          title="Certifications & achievements"
          description="A few milestones from my learning journey — with room for many more to come."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon] || Award;
            return (
              <Reveal key={cert.title} delay={i * 0.07}>
                <div className="group glass rounded-[26px] p-6 h-full hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute -top-10 -right-10 w-28 h-28 rounded-full opacity-40 transition-transform duration-500 group-hover:scale-125"
                    style={{ background: cert.color }}
                  />
                  <div
                    className="relative inline-flex items-center justify-center w-13 h-13 rounded-2xl mb-5"
                    style={{ backgroundColor: `${cert.color}33`, color: "#6A5A86", width: "52px", height: "52px" }}
                  >
                    <Icon size={24} style={{ color: "#6E5A8E" }} />
                  </div>
                  <h3 className="font-display text-xl text-ink leading-snug mb-3 pr-2">
                    {cert.title}
                  </h3>
                  <div className="space-y-1.5 text-sm">
                    <p className="text-ink-muted">
                      <span className="text-ink-soft">Issuer:</span>{" "}
                      <span className="italic text-[#9A93A8]">{cert.issuer}</span>
                    </p>
                    <p className="text-ink-muted">
                      <span className="text-ink-soft">Year:</span>{" "}
                      <span className="italic text-[#9A93A8]">{cert.date}</span>
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EDE6F5]">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#A08BC7]">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cert.color }} />
                      Certificate
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-sm text-ink-soft">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/80">
              <Award size={14} className="text-[#B9A5F5]" />
              Details can be personalized in <code className="font-mono text-[11px]">src/data/content.js</code>
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
