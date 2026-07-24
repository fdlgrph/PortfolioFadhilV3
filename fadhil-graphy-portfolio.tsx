import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Download,
  Mail,
  Instagram,
  Github,
  Linkedin,
  MessageCircle,
  ChevronDown,
  Camera,
  Video,
  Plane,
  Palette,
  Globe,
  Share2,
  Bot,
  Layers,
  Sparkles,
  Aperture,
  Plus,
  Minus,
  Star,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  DESIGN SYSTEM NOTES                                                */
/*  Palette: bg #050505 · card #111111 · primary emerald #22C55E       */
/*  Type: Manrope (display) / Inter (body, data)                       */
/*  Signature motif: camera aperture — f-stop eyebrows, iris scroll    */
/*  ring, blade-wipe loader — because the subject is a photographer/   */
/*  videographer. Narrower aperture (bigger f-number) = deeper into    */
/*  the page, mirroring depth of field.                                */
/* ------------------------------------------------------------------ */

const FONT_LINK_ID = "fg-fonts";
function useFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_LINK_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_LINK_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap";
    document.head.appendChild(link);
  }, []);
}

const MASCOT_URL = "https://c.termai.cc/i118/wkZY.png";

/* ------------------------------------------------------------------ */
/*  small reusable primitives                                          */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ fstop, label }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="font-mono text-[13px] tracking-[0.15em] text-primary/90 border border-primary/25 bg-primary/5 rounded-full px-2.5 py-1">
        {fstop}
      </span>
      <span className="h-px w-8 bg-gradient-to-r from-primary/60 to-transparent" />
      <span className="text-[13px] tracking-[0.25em] uppercase text-gray-500">
        {label}
      </span>
    </div>
  );
}

function Magnetic({ children, strength = 18, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const relX = e.clientX - (r.left + r.width / 2);
    const relY = e.clientY - (r.top + r.height / 2);
    x.set((relX / r.width) * strength);
    y.set((relY / r.height) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PrimaryButton({ children, icon: Icon = ArrowUpRight, onClick, href }) {
  const Comp = href ? "a" : "button";
  return (
    <Magnetic strength={10}>
      <Comp
        href={href}
        onClick={onClick}
        target={href ? "_blank" : undefined}
        rel={href ? "noopener noreferrer" : undefined}
        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-6 py-3.5 text-[14px] font-semibold text-black transition-transform active:scale-[0.97]"
      >
        <span className="relative z-10">{children}</span>
        <Icon className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-emerald-300 to-primary transition-transform duration-500 group-hover:translate-x-0" />
      </Comp>
    </Magnetic>
  );
}

function GhostButton({ children, icon: Icon = ArrowRight, onClick, href }) {
  const Comp = href ? "a" : "button";
  return (
    <Magnetic strength={10}>
      <Comp
        href={href}
        onClick={onClick}
        className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:border-primary/50 hover:bg-primary/5"
      >
        {children}
        <Icon className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-1" />
      </Comp>
    </Magnetic>
  );
}

/* ------------------------------------------------------------------ */
/*  loader — aperture blades open on load                              */
/* ------------------------------------------------------------------ */

function ApertureLoader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1900);
    return () => clearTimeout(t);
  }, [onDone]);

  const blades = Array.from({ length: 8 });
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative h-40 w-40">
        {blades.map((_, i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 h-20 w-10 origin-top bg-[#0d0d0d] border border-primary/20"
            style={{
              rotate: `${(360 / blades.length) * i}deg`,
              clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
            }}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.7, 0, 0.2, 1] }}
          />
        ))}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <Aperture className="h-10 w-10 text-primary" strokeWidth={1.2} />
        </motion.div>
      </div>
      <motion.p
        className="absolute bottom-16 font-mono text-xs tracking-[0.3em] text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        f/1.4 — FADHIL GRAPHY
      </motion.p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  cursor glow + scroll iris                                          */
/* ------------------------------------------------------------------ */

function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <motion.div
      className="pointer-events-none fixed z-[60] hidden h-[420px] w-[420px] rounded-full md:block"
      style={{
        left: x,
        top: y,
        translateX: "-50%",
        translateY: "-50%",
        background:
          "radial-gradient(circle, rgba(34,197,94,0.07) 0%, rgba(34,197,94,0) 70%)",
      }}
    />
  );
}

function ScrollIris() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });
  const dash = useTransform(progress, [0, 1], [126, 0]);
  const [pct, setPct] = useState(0);
  useEffect(() => progress.on("change", (v) => setPct(Math.round(v * 100))), [progress]);
  return (
    <div className="relative h-10 w-10">
      <svg viewBox="0 0 44 44" className="h-10 w-10 -rotate-90">
        <circle cx="22" cy="22" r="20" fill="none" stroke="#1c1c1c" strokeWidth="2" />
        <motion.circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          stroke="#22C55E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={126}
          style={{ strokeDashoffset: dash }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] text-gray-400">
        {pct}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  data                                                                */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { icon: Layers, title: "Brand Identity", copy: "Logo systems, visual language and guidelines built to hold up across every touchpoint." },
  { icon: Sparkles, title: "Content Creation", copy: "Scroll-stopping short-form and campaign content, shaped around platform-native storytelling." },
  { icon: Camera, title: "Photography", copy: "Editorial, product and event photography with intentional light, colour and composition." },
  { icon: Video, title: "Videography", copy: "Wedding films, brand videos and social edits — shot, graded and cut in-house." },
  { icon: Plane, title: "Drone Footage", copy: "Aerial coverage for events, venues and real estate, licensed and insured." },
  { icon: Palette, title: "Graphic Design", copy: "Print, digital and motion graphics that stay consistent with brand systems." },
  { icon: Globe, title: "Website Development", copy: "Fast, accessible, production-grade websites — from landing pages to full platforms." },
  { icon: Share2, title: "Social Media Management", copy: "Content calendars, growth strategy and community management that compounds." },
  { icon: Bot, title: "AI Automation", copy: "Bots and internal tools that remove repetitive work from creative operations." },
];

const PORTFOLIO = [
  { title: "Visivine Creative Hub", cat: "Web / Branding", desc: "Full brand site for a wedding videography & content studio — video hero, filterable portfolio, booking flow.", tech: "Next.js · Framer Motion · Tailwind" },
  { title: "ReminderBot Donation Page", cat: "Web / Product", desc: "Dynamic QRIS donation flow for an open-source Telegram bot, built on the EMVCo/QRIS TLV spec.", tech: "Node.js · QRIS · Glassmorphism UI" },
  { title: "Info Event Soloraya", cat: "Web / Platform", desc: "Public event listing site with a password-protected admin CMS and dual light/dark theming.", tech: "HTML · Tailwind · jsonbin.io" },
  { title: "Difa Store", cat: "Web / Commerce", desc: "Guest-checkout storefront shipped in two stacks — vanilla SPA and a Next.js App Router build.", tech: "Next.js · QRIS · Bank Transfer" },
  { title: "Concert Ticketing Site", cat: "Web / Events", desc: "Dark navy ticketing experience with a ticket-stub card system and interactive seat/tier selection.", tech: "JavaScript · Tailwind CSS" },
  { title: "FDHLBOT WhatsApp Suite", cat: "Automation", desc: "Multi-user WhatsApp bot with downloaders, reminders and scheduled jobs, deployed on Pterodactyl.", tech: "Baileys · node-cron" },
];
const CATS = ["All", ...Array.from(new Set(PORTFOLIO.map((p) => p.cat)))];

const SKILL_GROUPS = [
  {
    group: "Frontend",
    items: [
      { name: "Next.js", level: 92 },
      { name: "React", level: 90 },
      { name: "Tailwind CSS", level: 94 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 80 },
    ],
  },
  {
    group: "Design",
    items: [
      { name: "Adobe Photoshop", level: 88 },
      { name: "Illustrator", level: 82 },
      { name: "Lightroom", level: 90 },
      { name: "Premiere Pro", level: 86 },
      { name: "After Effects", level: 78 },
    ],
  },
  {
    group: "Production",
    items: [
      { name: "Photography", level: 88 },
      { name: "Videography", level: 90 },
      { name: "Drone Operation", level: 75 },
      { name: "Social Media Strategy", level: 84 },
      { name: "Brand Strategy", level: 80 },
    ],
  },
];

const EXPERIENCE = [
  { year: "2024 — Now", role: "Founder & Creative Director", org: "Visivine Creative Hub", copy: "Leading a wedding videography and brand content studio across the Klaten–Jogja–Solo region." },
  { year: "2023 — Now", role: "Independent Developer", org: "fdhldesign", copy: "Building bots, storefronts and web platforms for local businesses and open-source communities." },
  { year: "2022 — 2023", role: "Content & Social Media Specialist", org: "Freelance", copy: "Ran content calendars and growth strategy for regional creative and F&B brands." },
  { year: "2021 — 2022", role: "Photographer & Videographer", org: "Freelance", copy: "Started shooting events and portraits, building the visual foundation for FDHLGRPHY." },
];

const STATS = [
  { label: "Projects Delivered", value: 60, suffix: "+" },
  { label: "Happy Clients", value: 40, suffix: "+" },
  { label: "Hours of Content Produced", value: 1200, suffix: "+" },
  { label: "Years of Experience", value: 4, suffix: "+" },
];

const TESTIMONIALS = [
  { name: "Ratna S.", role: "Bride, Visivine Client", quote: "Our wedding film felt like it was directed, not just recorded. Every detail we cared about made the final cut." },
  { name: "Bima W.", role: "F&B Brand Owner", quote: "Fadhil rebuilt our whole online presence — content, visuals and the website — in a way that finally matched the quality of our food." },
  { name: "Dewi A.", role: "Event Organizer", copy: "", quote: "The drone coverage and same-week edit turnaround made our launch event look far bigger than it was." },
];

const FAQS = [
  { q: "What areas do you cover?", a: "I'm based in Klaten and primarily serve the Klaten–Jogja–Solo region, with travel available for larger productions." },
  { q: "Do you work on both brand and personal projects?", a: "Yes — from full brand systems and web platforms to weddings, portraits and individual content packages." },
  { q: "Can you handle a project end-to-end, from shoot to website?", a: "That's the core of how I work: strategy, production and development under one roof, so nothing gets lost in handoffs." },
  { q: "How do we start a project?", a: "Reach out through the contact section — a short call or WhatsApp chat is usually enough to scope timeline and budget." },
];

/* ------------------------------------------------------------------ */
/*  navbar                                                              */
/* ------------------------------------------------------------------ */

function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          solid ? "border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#home" className="flex items-center gap-2">
            <Aperture className="h-6 w-6 text-primary" strokeWidth={1.4} />
            <span className="font-display text-[15px] font-bold tracking-tight text-white">
              FADHIL<span className="text-primary">GRAPHY</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 backdrop-blur-md lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  active === l.href ? "text-black" : "text-gray-300 hover:text-white"
                }`}
              >
                {active === l.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <ScrollIris />
            <a
              href="#resume"
              className="text-[13px] font-medium text-gray-300 transition-colors hover:text-white"
            >
              Resume
            </a>
            <PrimaryButton href="https://wa.me/6281234567890" icon={ArrowUpRight}>
              Let's Talk
            </PrimaryButton>
          </div>

          <button
            className="rounded-full border border-white/10 p-2.5 text-white lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-[#050505]/98 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-[15px] font-bold text-white">
                FADHIL<span className="text-primary">GRAPHY</span>
              </span>
              <button onClick={() => setOpen(false)} className="rounded-full border border-white/10 p-2.5 text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-1 px-8">
              {[...NAV_LINKS, { label: "Resume", href: "#resume" }].map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="border-b border-white/5 py-4 font-display text-3xl font-semibold text-white/90"
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-screen items-center overflow-hidden pt-28">
      {/* ambient gradient lights */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-primary/20 blur-[140px]"
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-emerald-400/10 blur-[130px]"
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <div>
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[12px] tracking-[0.15em] text-gray-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              AVAILABLE FOR PROJECTS · KLATEN, ID
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display text-[13vw] font-extrabold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.6rem]">
              Hi, I'm <span className="whitespace-nowrap">Ahmad Nur</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-emerald-300 to-primary bg-clip-text text-transparent">
                Fadhil.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl font-display text-xl font-medium text-gray-300 sm:text-2xl">
              Creative ideas deserve creative execution.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-gray-500">
              I help brands grow through content creation, branding, photography, videography, web
              development and digital experiences.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <PrimaryButton href="#portfolio">View Portfolio</PrimaryButton>
              <GhostButton icon={Download} href="#resume">
                Download CV
              </GhostButton>
              <GhostButton icon={ArrowRight} href="#contact">
                Contact Me
              </GhostButton>
            </div>
          </Reveal>
        </div>

        {/* mascot */}
        <div className="relative mx-auto flex h-[380px] w-[380px] items-center justify-center sm:h-[440px] sm:w-[440px]">
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-[90px]" />
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full bg-primary/70"
              style={{
                left: `${10 + ((i * 37) % 90)}%`,
                top: `${10 + ((i * 53) % 90)}%`,
              }}
              animate={{ y: [0, -16, 0], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
          <motion.img
            src={MASCOT_URL}
            alt="Fadhil Graphy mascot"
            className="relative z-10 h-full w-full object-contain drop-shadow-[0_25px_60px_rgba(34,197,94,0.25)]"
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ChevronDown className="h-5 w-5 text-gray-600" />
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  about                                                               */
/* ------------------------------------------------------------------ */

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          setStarted(true);
          const dur = 1400;
          const t0 = performance.now();
          function tick(t) {
            const p = Math.min(1, (t - t0) / dur);
            setVal(Math.floor(p * to));
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [to, started]);
  return (
    <span ref={ref} className="font-display text-4xl font-extrabold text-white sm:text-5xl">
      {val}
      {suffix}
    </span>
  );
}

function About() {
  const FACTS = [
    "Runs four concurrent creative & dev ventures under fdhldesign",
    "Shoots weddings by day, ships code at night",
    "Built an open-source Telegram bot used well beyond Klaten",
    "Believes every brand deserves a website as considered as its visuals",
  ];
  return (
    <section id="about" className="relative border-t border-white/5 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Eyebrow fstop="f/1.4" label="About" />
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-card">
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(34,197,94,0.25), transparent 60%)",
                }}
              />
              <img
                src={MASCOT_URL}
                alt="Ahmad Nur Fadhil"
                className="absolute bottom-0 left-1/2 h-[85%] w-auto -translate-x-1/2 object-contain"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                A one-person studio that treats every deliverable like a launch.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-gray-400">
                I'm Ahmad Nur Fadhil — known online as FDHLGRPHY — a creative director, developer and
                photographer based in Kab. Klaten, Indonesia. What started as freelance photography
                grew into Visivine Creative Hub, a string of self-built products like ReminderBot and
                Difa Store, and a design practice that spans the Klaten–Jogja–Solo region. I move
                between camera, code editor and client call in the same day, which is exactly how I
                like it.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/5 pt-8 sm:grid-cols-4">
                {STATS.slice(0, 4).map((s) => (
                  <div key={s.label}>
                    <Counter to={s.value} suffix={s.suffix} />
                    <p className="mt-1 text-[12px] leading-snug text-gray-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <ul className="mt-10 space-y-3">
                {FACTS.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px] text-gray-400">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  services                                                            */
/* ------------------------------------------------------------------ */

function Services() {
  return (
    <section id="services" className="relative border-t border-white/5 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Eyebrow fstop="f/2" label="Services" />
        <Reveal>
          <h2 className="max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
            Everything a brand needs to look, sound and build like itself.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-card p-7"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/0 blur-2xl transition-colors duration-500 group-hover:bg-primary/20" />
                <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-primary transition-colors group-hover:border-primary/40">
                  <s.icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <h3 className="relative mt-5 font-display text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="relative mt-2 text-[13.5px] leading-relaxed text-gray-500">{s.copy}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  portfolio                                                           */
/* ------------------------------------------------------------------ */

function Portfolio() {
  const [cat, setCat] = useState("All");
  const items = cat === "All" ? PORTFOLIO : PORTFOLIO.filter((p) => p.cat === cat);

  return (
    <section id="portfolio" className="relative border-t border-white/5 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Eyebrow fstop="f/2.8" label="Featured Portfolio" />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="max-w-xl font-display text-3xl font-bold text-white sm:text-4xl">
              Selected work, shipped and live.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="flex flex-wrap gap-2">
              {CATS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-full border px-4 py-2 text-[12.5px] font-medium transition-colors ${
                    cat === c
                      ? "border-primary bg-primary text-black"
                      : "border-white/10 text-gray-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover="hover"
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card"
              >
                <motion.div
                  className="pointer-events-none absolute inset-0 rounded-2xl"
                  variants={{
                    hover: { boxShadow: "inset 0 0 0 1.5px rgba(34,197,94,0.6)" },
                  }}
                  transition={{ duration: 0.3 }}
                />
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-[#0d0d0d] to-[#161616]">
                  <motion.div
                    variants={{ hover: { scale: 1.08 } }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 opacity-30"
                    style={{
                      background:
                        "radial-gradient(circle at 60% 40%, rgba(34,197,94,0.35), transparent 60%)",
                    }}
                  />
                  <motion.div
                    variants={{ hover: { scale: 1.1, rotate: 4 } }}
                    transition={{ duration: 0.5 }}
                  >
                    <Camera className="h-12 w-12 text-white/15" strokeWidth={1} />
                  </motion.div>
                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[11px] text-gray-300 backdrop-blur-md">
                    {p.cat}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-gray-500">{p.desc}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                    <span className="font-mono text-[11px] text-gray-600">{p.tech}</span>
                    <span className="flex items-center gap-1 text-[13px] font-semibold text-primary">
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  skills                                                              */
/* ------------------------------------------------------------------ */

function SkillBar({ name, level, delay }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[13.5px] font-medium text-gray-300">{name}</span>
        <span className="font-mono text-[12px] text-primary">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-300"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative border-t border-white/5 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Eyebrow fstop="f/4" label="Skills" />
        <Reveal>
          <h2 className="max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
            Fluent across the whole production pipeline.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 0.08}>
              <div className="rounded-2xl border border-white/10 bg-card p-7">
                <h3 className="mb-6 font-display text-base font-semibold text-white">{g.group}</h3>
                <div className="space-y-5">
                  {g.items.map((it, i) => (
                    <SkillBar key={it.name} {...it} delay={i * 0.08} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  experience                                                          */
/* ------------------------------------------------------------------ */

function Experience() {
  return (
    <section id="experience" className="relative border-t border-white/5 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <Eyebrow fstop="f/5.6" label="Experience" />
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">The path so far.</h2>
        </Reveal>

        <div className="relative mt-14 space-y-12 border-l border-white/10 pl-8">
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.08}>
              <div className="relative">
                <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-[#050505]" />
                <span className="font-mono text-[12px] tracking-wide text-primary">{e.year}</span>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-white">{e.role}</h3>
                <p className="text-[13.5px] text-gray-500">{e.org}</p>
                <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-gray-400">{e.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  stats band                                                          */
/* ------------------------------------------------------------------ */

function Stats() {
  return (
    <section className="relative border-t border-white/5 px-6 py-20 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="text-center lg:text-left">
            <Counter to={s.value} suffix={s.suffix} />
            <p className="mt-2 text-[13px] text-gray-500">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  testimonials                                                        */
/* ------------------------------------------------------------------ */

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);
  const t = TESTIMONIALS[i];
  return (
    <section id="testimonials" className="relative border-t border-white/5 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-4xl text-center">
        <Eyebrow fstop="f/11" label="Testimonials" />
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-3 mb-8">
            {Array.from({ length: 5 }).map((_, s) => (
              <Star key={s} className="h-4 w-4 fill-primary text-primary" />
            ))}
          </div>
        </div>
        <div className="relative min-h-[160px] rounded-3xl border border-white/10 bg-card p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-display text-xl font-medium leading-relaxed text-gray-200 sm:text-2xl">
                "{t.quote}"
              </p>
              <p className="mt-6 text-[14px] font-semibold text-white">{t.name}</p>
              <p className="text-[12.5px] text-gray-500">{t.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {TESTIMONIALS.map((_, s) => (
            <button
              key={s}
              onClick={() => setI(s)}
              className={`h-1.5 rounded-full transition-all ${
                s === i ? "w-6 bg-primary" : "w-1.5 bg-white/15"
              }`}
              aria-label={`Testimonial ${s + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  faq                                                                 */
/* ------------------------------------------------------------------ */

function FAQItem({ item, open, onClick }) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="font-display text-base font-medium text-white sm:text-lg">{item.q}</span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-primary">
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 max-w-2xl text-[14px] leading-relaxed text-gray-500">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="blog" className="relative border-t border-white/5 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <Eyebrow fstop="f/16" label="Frequently Asked" />
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Questions, answered.</h2>
        </Reveal>
        <div className="mt-10">
          {FAQS.map((f, i) => (
            <FAQItem key={f.q} item={f} open={open === i} onClick={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  contact + whatsapp modal                                            */
/* ------------------------------------------------------------------ */

function WhatsAppModal({ open, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-sm rounded-3xl border border-white/10 bg-card p-8"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MessageCircle className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-center font-display text-xl font-semibold text-white">
              Contact via WhatsApp
            </h3>
            <p className="mt-2 text-center text-[13.5px] leading-relaxed text-gray-500">
              You are about to leave this website and continue the conversation on WhatsApp.
            </p>
            <div className="mt-7 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 rounded-full border border-white/15 py-3 text-[13.5px] font-semibold text-gray-300 transition-colors hover:bg-white/5"
              >
                Cancel
              </button>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex-1 rounded-full bg-primary py-3 text-center text-[13.5px] font-semibold text-black transition-transform active:scale-[0.97]"
              >
                Continue
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Contact({ onOpenWhatsApp }) {
  const LINKS = [
    { icon: Mail, label: "Email", value: "hello@fdhlgraphy.com", href: "mailto:hello@fdhlgraphy.com" },
    { icon: Instagram, label: "Instagram", value: "@fdhlgrphy", href: "https://instagram.com/fdhlgrphy" },
    { icon: Github, label: "GitHub", value: "fdhldesign", href: "https://github.com" },
    { icon: Linkedin, label: "LinkedIn", value: "Ahmad Nur Fadhil", href: "https://linkedin.com" },
  ];
  return (
    <section id="contact" className="relative border-t border-white/5 px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Eyebrow fstop="f/22" label="Contact" />
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Have a project in
              <br />
              mind? Let's build it.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-gray-500">
              Whether it's a wedding film, a brand system, or a full website — tell me what you're
              working on and I'll get back to you within a day.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <PrimaryButton icon={MessageCircle} onClick={onOpenWhatsApp}>
                Chat on WhatsApp
              </PrimaryButton>
              <GhostButton icon={Mail} href="mailto:hello@fdhlgraphy.com">
                Send an Email
              </GhostButton>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-card p-5 transition-colors hover:border-primary/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-primary">
                    <l.icon className="h-4.5 w-4.5" />
                  </span>
                  <span>
                    <span className="block text-[12px] text-gray-500">{l.label}</span>
                    <span className="block text-[13.5px] font-medium text-white">{l.value}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-gray-600 transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  footer + floating whatsapp button                                   */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/5 pb-12 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <img src={MASCOT_URL} alt="mascot" className="h-12 w-12 object-contain" />
              <span className="font-display text-lg font-bold text-white">
                FADHIL<span className="text-primary">GRAPHY</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-gray-500">
              Creative direction, content and code — built from Klaten for brands everywhere.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-[13.5px] text-gray-400 sm:grid-cols-3">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-primary">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            {[Instagram, Github, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-[12px] text-gray-600 sm:flex-row">
          <span>© {new Date().getFullYear()} Ahmad Nur Fadhil — FADHILGRAPHY. All rights reserved.</span>
          <span className="font-mono">Designed & built with f/1.4 focus.</span>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp({ onOpen }) {
  return (
    <motion.button
      onClick={onOpen}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-black shadow-[0_10px_30px_rgba(34,197,94,0.4)]"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      aria-label="Contact via WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
      <MessageCircle className="relative h-6 w-6" />
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/*  app                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  useFonts();
  const [loading, setLoading] = useState(true);
  const [waOpen, setWaOpen] = useState(false);

  return (
    <div
      className="relative min-h-screen bg-[#050505] text-white antialiased"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <style>{`
        .font-display { font-family: 'Manrope', sans-serif; }
        .bg-card { background-color: #111111; }
        .text-primary { color: #22C55E; }
        .bg-primary { background-color: #22C55E; }
        .border-primary { border-color: #22C55E; }
        html { scroll-behavior: smooth; }
        ::selection { background: #22C55E; color: #050505; }
      `}</style>

      <AnimatePresence>{loading && <ApertureLoader onDone={() => setLoading(false)} />}</AnimatePresence>

      {!loading && (
        <>
          <CursorGlow />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <Skills />
            <Experience />
            <Stats />
            <Testimonials />
            <FAQ />
            <Contact onOpenWhatsApp={() => setWaOpen(true)} />
          </main>
          <Footer />
          <FloatingWhatsApp onOpen={() => setWaOpen(true)} />
          <WhatsAppModal open={waOpen} onClose={() => setWaOpen(false)} />
        </>
      )}
    </div>
  );
}
