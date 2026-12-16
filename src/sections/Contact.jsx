import { useState } from "react";
import { Mail, Send, MapPin, ArrowUpRight, Copy, Check, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/content";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [copied, setCopied] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = form;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: "error", msg: "Please fill in your name, email, and message." });
      return;
    }
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio message from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Hi Nitya,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${site.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatus({ type: "success", msg: "Your email app should open with the message ready to send." });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = site.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 w-[420px] h-[420px] rounded-full bg-[#E6DAFA]/60 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-[#F7DEEA]/60 blur-3xl" />
      <div className="container-shell relative">
        <SectionHeading
          kicker="Get In Touch"
          title="Let's create something amazing together"
          description="Have a project in mind, an opportunity to share, or just want to say hello? My inbox is always open."
        />

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Left: contact info */}
          <Reveal className="lg:col-span-2">
            <div className="glass rounded-[28px] p-8 md:p-9 h-full flex flex-col">
              <p className="font-display text-2xl md:text-3xl text-ink leading-snug mb-4">
                Let's connect.
              </p>
              <p className="text-ink-muted leading-relaxed mb-8">
                I'm always happy to connect with fellow developers, designers, and anyone who loves building meaningful things. Feel free to reach out!
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/55 border border-white/80">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F1EBFF] text-[#8A72D6] flex-shrink-0">
                    <Mail size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink-soft mb-0.5">Email</p>
                    <a href={`mailto:${site.email}`} className="text-sm text-ink font-medium hover:text-[#7A5FC8] transition-colors break-all">
                      {site.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/80 border border-[#EAE2F6] text-ink-soft hover:text-[#7A5FC8] hover:border-[#D7C9F5] transition-colors flex-shrink-0"
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>

                <a
                  href={site.phoneHref || `tel:${site.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/55 border border-white/80 hover:bg-white/80 hover:-translate-y-0.5 transition-all duration-200 group"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#FFF3EC] text-[#D89F7A] flex-shrink-0">
                    <Phone size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink-soft mb-0.5">Phone</p>
                    <p className="text-sm text-ink font-medium">{site.phone}</p>
                  </div>
                  <ArrowUpRight size={18} className="text-ink-soft group-hover:text-[#7A5FC8] transition-colors" />
                </a>

                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/55 border border-white/80 hover:bg-white/80 hover:-translate-y-0.5 transition-all duration-200 group"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#EDF6FD] text-[#6FA7D6] flex-shrink-0">
                    <LinkedinIcon size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink-soft mb-0.5">LinkedIn</p>
                    <p className="text-sm text-ink font-medium">Connect with me</p>
                  </div>
                  <ArrowUpRight size={18} className="text-ink-soft group-hover:text-[#7A5FC8] transition-colors" />
                </a>

                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/55 border border-white/80 hover:bg-white/80 hover:-translate-y-0.5 transition-all duration-200 group"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#FCEEF5] text-[#D08AAF] flex-shrink-0">
                    <GithubIcon size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink-soft mb-0.5">GitHub</p>
                    <p className="text-sm text-ink font-medium">See my code</p>
                  </div>
                  <ArrowUpRight size={18} className="text-ink-soft group-hover:text-[#7A5FC8] transition-colors" />
                </a>
              </div>

              <div className="mt-auto pt-6 border-t border-[#EBE2F5] flex items-center gap-2 text-sm text-ink-soft">
                <MapPin size={16} className="text-[#B9A5F5]" />
                <span>{site.location}</span>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal className="lg:col-span-3" delay={0.1}>
            <div className="glass-strong rounded-[28px] p-8 md:p-9 h-full">
              <p className="font-display text-2xl text-ink mb-2">Send a message</p>
              <p className="text-sm text-ink-soft mb-7">
                Fill out the form and it will open in your email app, ready to send.
              </p>

              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="block text-sm font-medium text-ink mb-2">Your name</span>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={onChange}
                      className="field-input"
                      placeholder="Jane Doe"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="block text-sm font-medium text-ink mb-2">Your email</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      className="field-input"
                      placeholder="jane@example.com"
                      autoComplete="email"
                      required
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="block text-sm font-medium text-ink mb-2">Subject</span>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={onChange}
                    className="field-input"
                    placeholder="What's this about?"
                  />
                </label>

                <label className="block">
                  <span className="block text-sm font-medium text-ink mb-2">Message</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    className="field-input"
                    placeholder="Tell me about your project, idea, or just say hi..."
                    required
                  />
                </label>

                {status.msg && (
                  <p
                    className={`text-sm px-4 py-3 rounded-xl ${
                      status.type === "error"
                        ? "bg-[#FFF1F3] text-[#C05A6E] border border-[#F5D7DD]"
                        : "bg-[#F1FAF5] text-[#5E8F72] border border-[#D9EBE1]"
                    }`}
                    role="status"
                  >
                    {status.msg}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button type="submit" className="btn-primary">
                    <span>Send Message</span>
                    <Send size={17} />
                  </button>
                  <p className="text-xs text-ink-soft">
                    Or email me directly at{" "}
                    <a href={`mailto:${site.email}`} className="text-[#7A5FC8] underline underline-offset-2">
                      {site.email}
                    </a>
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
