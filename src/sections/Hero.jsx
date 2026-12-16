import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Mail, Sparkles, Code2, Palette } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { site } from "../data/content";

export default function Hero() {
  const reduce = useReducedMotion();

  const handleScroll = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Decorative background blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#DCCEF8]/50 blur-3xl float-a" />
        <div className="absolute top-32 right-[5%] w-[340px] h-[340px] rounded-full bg-[#F7D9E8]/70 blur-3xl float-b" />
        <div className="absolute bottom-10 left-[30%] w-[300px] h-[300px] rounded-full bg-[#D9EAFE]/70 blur-3xl float-c" />
        <div className="absolute top-[18%] left-[45%] w-3 h-3 rounded-full bg-[#CBB8F2]/80" />
        <div className="absolute top-[70%] left-[12%] w-2 h-2 rounded-full bg-[#F2C4D8]/90" />
        <div className="absolute top-[25%] right-[18%] w-2.5 h-2.5 rounded-full bg-[#BFD9F5]/90" />
        <div className="absolute bottom-[25%] right-[35%] w-2 h-2 rounded-full bg-[#D9C9F5]/90" />
        {/* subtle ring */}
        <div className="absolute top-[12%] right-[8%] w-40 h-40 rounded-full border border-[#DCCEF5]/50 spin-slow hidden md:block" />
        <div className="absolute top-[12%] right-[8%] w-40 h-40 rounded-full border border-[#DCCEF5]/20 scale-[1.35] hidden md:block" />
      </div>

      <div className="container-shell relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
          {/* Left: copy */}
          <motion.div
            variants={reduce ? undefined : container}
            initial={reduce ? undefined : "hidden"}
            animate={reduce ? undefined : "show"}
            className="max-w-2xl"
          >
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-soft text-sm font-medium text-[#6F5FA0] mb-6"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-[#B9A5F5] animate-pulse" />
              {site.greeting}
            </motion.p>

            <motion.h1
              variants={item}
              className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight text-ink"
            >
              <span className="block">Nitya</span>
              <span className="block gradient-text pb-2">Pandey</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 text-base sm:text-lg md:text-xl text-ink-muted font-medium leading-relaxed max-w-xl"
            >
              {site.tagline}
            </motion.p>

            <motion.p
              variants={item}
              className="mt-5 text-[0.98rem] sm:text-[1.05rem] text-ink-soft leading-relaxed max-w-xl"
            >
              {site.intro}
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => handleScroll(e, "#projects")}
                className="btn-primary"
              >
                <span>Explore My Work</span>
                <ArrowDown size={18} />
              </a>
              <a
                href={site.resumeUrl}
                className="btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
                title="Place your resume at public/resume.pdf to enable this link"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-10 flex items-center gap-4">
              <span className="text-sm text-ink-soft font-medium mr-1">Find me on</span>
              <div className="flex items-center gap-3">
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="group inline-flex items-center justify-center w-11 h-11 rounded-full glass text-[#6A5F86] hover:text-[#5A3FA8] hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
                >
                  <GithubIcon size={20} />
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="group inline-flex items-center justify-center w-11 h-11 rounded-full glass text-[#6A5F86] hover:text-[#5A3FA8] hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
                >
                  <LinkedinIcon size={20} />
                </a>
                <a
                  href={site.socials.email}
                  aria-label="Send email"
                  className="group inline-flex items-center justify-center w-11 h-11 rounded-full glass text-[#6A5F86] hover:text-[#5A3FA8] hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
                >
                  <Mail size={20} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: portrait */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={reduce ? undefined : { opacity: 0, scale: 0.96, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          >
            <div className="relative w-full max-w-[480px] aspect-square">
              {/* glow behind */}
              <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-[#D9CCF6]/70 via-[#F5DCEA]/60 to-[#D6E9FA]/70 blur-2xl" />
              {/* outer ring */}
              <div className="absolute inset-0 rounded-full border border-white/70 bg-white/20 backdrop-blur-sm shadow-[0_20px_60px_rgba(140,120,180,0.18)]" />
              <div className="absolute inset-[5%] rounded-full border border-[#E6DAF8]/80" />
              {/* image */}
              <div className="absolute inset-[8%] rounded-full overflow-hidden border-4 border-white/90 shadow-inner bg-white">
                <img
                  src={site.avatar}
                  alt="Portrait of Nitya Pandey"
                  className="w-full h-full object-cover object-[center_20%] bg-white"
                />
              </div>

              {/* Floating card: role */}
              <motion.div
                className="absolute -left-2 sm:-left-8 top-[18%] glass-strong rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg"
                animate={reduce ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#EFE8FF] text-[#8A72D6]">
                  <Code2 size={20} />
                </span>
                <div>
                  <p className="text-[11px] text-ink-soft font-medium uppercase tracking-wider">Focus</p>
                  <p className="text-sm font-semibold text-ink leading-tight">Frontend Development</p>
                </div>
              </motion.div>

              {/* Floating card: design */}
              <motion.div
                className="absolute -right-2 sm:-right-6 top-[55%] glass-strong rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg"
                animate={reduce ? undefined : { y: [0, 10, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FCEEF5] text-[#D08AAF]">
                  <Palette size={20} />
                </span>
                <div>
                  <p className="text-[11px] text-ink-soft font-medium uppercase tracking-wider">Passion</p>
                  <p className="text-sm font-semibold text-ink leading-tight">Creative Design</p>
                </div>
              </motion.div>

              {/* Floating card: problem solver */}
              <motion.div
                className="absolute left-[10%] -bottom-2 sm:bottom-2 glass-strong rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg"
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#EDF6FD] text-[#7AAED8]">
                  <Sparkles size={20} />
                </span>
                <div>
                  <p className="text-[11px] text-ink-soft font-medium uppercase tracking-wider">Mindset</p>
                  <p className="text-sm font-semibold text-ink leading-tight">Problem Solver</p>
                </div>
              </motion.div>

              {/* small decorative badge */}
              <div className="absolute right-[12%] -top-2 glass rounded-full px-4 py-2 text-xs font-semibold text-[#7A64B8] shadow-sm">
                ✦ Open to opportunities
              </div>
            </div>
          </motion.div>
        </div>

        {/* scroll hint */}
        <motion.div
          className="mt-14 lg:mt-10 flex justify-center lg:justify-start"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <a
            href="#about"
            onClick={(e) => handleScroll(e, "#about")}
            className="inline-flex items-center gap-3 text-sm text-ink-soft hover:text-ink transition-colors group"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DCCEF0] bg-white/40 group-hover:translate-y-1 transition-transform duration-300">
              <ArrowDown size={16} />
            </span>
            <span className="tracking-wide">Scroll to explore</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
