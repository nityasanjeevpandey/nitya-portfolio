import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const reduce = useReducedMotion();

  const handleMove = (e) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 10;
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.01,1.01,1.01)`
    );
    setGlare({ x: x * 100, y: y * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="tilt-card group relative flex h-full flex-col rounded-[28px] overflow-hidden bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_10px_40px_rgba(120,100,170,0.08)]"
      style={{ transform, transition: "transform 180ms ease-out" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
    >
      {/* glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: glare.opacity * 0.35,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.9) 0%, transparent 55%)`,
        }}
      />

      {/* Project preview — custom in-app mockup, no external image needed */}
      <div className="relative shrink-0 overflow-hidden" style={{ background: project.accentSoft }}>
        <div className="aspect-[4/3] overflow-hidden">
          <div
            role="img"
            aria-label={`${project.name} interface preview`}
            className="h-full w-full px-3 pb-3 pt-11 transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:px-4 sm:pb-4"
          >
            <ProjectPreview project={project} />
          </div>
        </div>
        <div className="absolute top-4 left-4 flex flex-wrap gap-2 pr-4">
          {project.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-white/80 text-[#5E4E72] backdrop-blur-sm border border-white/70 shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-2" style={{ color: project.accent }}>
          {project.tagline}
        </p>
        <h3 className="font-display text-2xl md:text-[1.7rem] text-ink leading-tight mb-3">
          {project.name}
        </h3>
        <p className="text-[0.94rem] text-ink-muted leading-relaxed mb-5">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-ink bg-white/70 border border-[#E6DDF5] hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-ink-soft bg-[#F7F4FB] border border-[#EBE4F5] cursor-default select-none"
              title="Add your GitHub link in src/data/content.js"
              aria-label="GitHub link coming soon"
            >
              <GithubIcon size={16} />
              <span>Code (soon)</span>
            </span>
          )}

          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: `linear-gradient(135deg, ${project.accent}, #D8B3D8)` , boxShadow: `0 8px 20px ${project.accent}55` }}
            >
              <span>Live Demo</span>
              <ArrowUpRight size={16} />
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-[#8A7A9A] bg-white/40 border border-dashed border-[#DCCEEF] cursor-default select-none"
              title="Add your live demo link in src/data/content.js"
            >
              <span>Live Demo (soon)</span>
              <ArrowUpRight size={16} />
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
