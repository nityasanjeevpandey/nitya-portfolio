import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth > 980) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const handleNav = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActive(href);
      setOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4">
      <nav
        className="mx-auto flex items-center justify-between rounded-full px-5 sm:px-6 py-3 transition-all duration-300"
        style={{
          maxWidth: "1180px",
          background: scrolled ? "rgba(255,255,255,0.78)" : "rgba(255,255,255,0.42)",
          backdropFilter: "blur(18px) saturate(140%)",
          WebkitBackdropFilter: "blur(18px) saturate(140%)",
          border: "1px solid rgba(255,255,255,0.75)",
          boxShadow: scrolled
            ? "0 10px 30px rgba(120,100,170,0.12)"
            : "0 4px 16px rgba(120,100,170,0.06)",
        }}
        aria-label="Primary"
      >
        <a
          href="#home"
          onClick={(e) => handleNav(e, "#home")}
          className="font-display text-xl sm:text-2xl text-ink tracking-tight flex items-center gap-2"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-[#CDBCF0] to-[#F2CFE0] text-white text-base font-semibold shadow-sm">
            N
          </span>
          <span className="hidden sm:inline">
            {site.firstName}
            <span className="text-[#9A84E0]">.</span>
          </span>
        </a>

        <ul className="desktop-nav flex items-center gap-7 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className={`nav-link ${active === link.href ? "active" : ""}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleNav(e, "#contact")}
            className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#B9A5F5] to-[#D9B2D9] shadow-[0_6px_18px_rgba(185,165,245,0.35)] hover:shadow-[0_10px_24px_rgba(185,165,245,0.45)] hover:-translate-y-0.5 transition-all duration-200"
          >
            Let's Talk
          </a>
          <button
            type="button"
            className="mobile-nav-toggle hidden items-center justify-center w-10 h-10 rounded-full bg-white/70 border border-white/80 text-ink"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile panel */}
      <div
        id="mobile-nav"
        className="mobile-nav-panel mx-auto mt-3 overflow-hidden transition-all duration-300"
        style={{
          maxWidth: "1180px",
          maxHeight: open ? "420px" : "0px",
          opacity: open ? 1 : 0,
          transform: open ? "translateY(0)" : "translateY(-8px)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <div className="glass-strong rounded-3xl p-5">
          <ul className="list-none m-0 p-0 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className={`block px-4 py-3 rounded-2xl text-[0.95rem] font-medium transition-colors ${
                    active === link.href
                      ? "bg-[#F1EBFF] text-[#6F59C9]"
                      : "text-ink-muted hover:bg-white/70 hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={(e) => handleNav(e, "#contact")}
                className="block text-center px-4 py-3 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-[#B9A5F5] to-[#D9B2D9]"
              >
                Let's Talk
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
