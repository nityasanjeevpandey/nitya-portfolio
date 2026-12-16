import { Mail, ArrowUp, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { site, navLinks } from "../data/content";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const year = YEAR;

  const handleNav = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-16 pb-8 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F3ECFA]/50 to-[#EBE4F8]/70" />
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#DCCEF2] to-transparent" />

      <div className="container-shell relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-[#E6DCF2]">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#home"
              onClick={(e) => handleNav(e, "#home")}
              className="inline-flex items-center gap-3 mb-4"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-[#CDBCF0] to-[#F2CFE0] text-white text-lg font-semibold shadow-sm">
                N
              </span>
              <span className="font-display text-2xl text-ink">
                Nitya Pandey<span className="text-[#9A84E0]">.</span>
              </span>
            </a>
            <p className="text-ink-muted leading-relaxed max-w-sm mb-6">
              Designed with creativity and built with passion. Thank you for stopping by.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 border border-white/80 text-[#6A5F86] hover:text-[#6F59C9] hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 border border-white/80 text-[#6A5F86] hover:text-[#6F59C9] hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={site.socials.email}
                aria-label="Email"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 border border-white/80 text-[#6A5F86] hover:text-[#6F59C9] hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-sm font-semibold text-ink mb-4 tracking-wide">Quick Links</p>
            <ul className="space-y-2.5 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="text-sm text-ink-muted hover:text-[#7A5FC8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact mini */}
          <div>
            <p className="text-sm font-semibold text-ink mb-4 tracking-wide">Say Hello</p>
            <ul className="space-y-2.5 list-none p-0 m-0 text-sm text-ink-muted">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-[#7A5FC8] transition-colors break-all">
                  {site.email}
                </a>
              </li>
              <li>{site.location}</li>
              <li className="pt-2">
                <span className="inline-flex items-center gap-2 text-xs text-[#8A7AAA] bg-white/60 px-3 py-1.5 rounded-full border border-white/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9FD3AE] animate-pulse" />
                  Open to opportunities
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <p className="text-sm text-ink-soft flex items-center gap-1.5">
            <span>© {year} {site.name}.</span>
            <span className="hidden sm:inline">Made with</span>
            <Heart size={14} className="text-[#D8A0BE] fill-[#EBC5D8] hidden sm:inline" />
            <span className="hidden sm:inline">and lots of curiosity.</span>
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-ink-muted bg-white/60 border border-white/80 hover:bg-white hover:-translate-y-0.5 hover:text-[#7A5FC8] transition-all duration-200"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
