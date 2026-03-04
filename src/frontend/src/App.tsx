import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import type React from "react";
import { useRef } from "react";

// ─────────────────────────────────────────────
// Animated gradient vertical divider
// ─────────────────────────────────────────────
function AnimatedDivider() {
  return (
    <div className="hidden lg:flex items-center justify-center flex-shrink-0 w-px self-stretch">
      <div
        className="animate-divider w-[2px] rounded-full"
        style={{
          height: "70%",
          background:
            "linear-gradient(to bottom, transparent 0%, oklch(0.65 0.14 215 / 0.6) 30%, oklch(0.55 0.18 270 / 0.7) 60%, oklch(0.45 0.20 290 / 0.5) 80%, transparent 100%)",
        }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────
// B2B Card
// ─────────────────────────────────────────────
function B2BCard() {
  return (
    <a
      href="#iq"
      data-ocid="b2b.card"
      className="card-lift group relative flex flex-col overflow-hidden rounded-5xl flex-1 min-w-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2"
      style={
        {
          "--tw-ring-color": "oklch(0.52 0.14 215 / 0.5)",
          background:
            "linear-gradient(145deg, oklch(0.97 0.025 210) 0%, oklch(0.93 0.045 202) 50%, oklch(0.90 0.065 195) 100%)",
          boxShadow:
            "0 24px 60px -12px oklch(0.52 0.12 215 / 0.15), 0 8px 20px -4px oklch(0.52 0.12 215 / 0.10)",
          padding: "clamp(32px, 5vw, 52px)",
        } as React.CSSProperties
      }
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background =
          "linear-gradient(145deg, oklch(0.99 0.03 210) 0%, oklch(0.95 0.055 202) 50%, oklch(0.93 0.075 195) 100%)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background =
          "linear-gradient(145deg, oklch(0.97 0.025 210) 0%, oklch(0.93 0.045 202) 50%, oklch(0.90 0.065 195) 100%)";
      }}
    >
      {/* Subtle corner glow */}
      <div
        className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.72 0.12 190 / 0.25) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />

      {/* Label chip */}
      <div className="inline-flex items-center gap-1.5 mb-5">
        <span
          className="text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full"
          style={{
            background: "oklch(0.88 0.07 205 / 0.7)",
            color: "oklch(0.28 0.09 215)",
          }}
        >
          For Business
        </span>
      </div>

      {/* Headline */}
      <h3
        className="font-display font-bold leading-tight mb-4"
        style={{
          fontSize: "clamp(1.25rem, 2.2vw, 1.7rem)",
          color: "oklch(0.16 0.05 225)",
        }}
      >
        Recruiters, Hiring Managers, &amp; Agencies
      </h3>

      <p
        className="text-sm leading-relaxed mb-6"
        style={{ color: "oklch(0.38 0.04 225)" }}
      >
        Access top-tier talent with AI-driven screening, structured pipelines,
        and collaborative hiring workflows built for real teams.
      </p>

      {/* CTA button */}
      <button
        type="button"
        data-ocid="b2b.primary_button"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 mb-8 group-hover:gap-3"
        style={{
          background: "oklch(0.44 0.13 215)",
          color: "oklch(0.98 0.005 220)",
          boxShadow: "0 4px 14px oklch(0.44 0.13 215 / 0.35)",
        }}
      >
        Explore McCoy IQ
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </button>

      {/* Product preview image — clipped at bottom */}
      <div
        className="relative overflow-hidden rounded-2xl"
        style={{
          height: "260px",
          boxShadow: "0 -2px 20px oklch(0.52 0.12 215 / 0.10) inset",
        }}
      >
        <img
          src="/assets/generated/b2b-dashboard-preview.dim_600x500.png"
          alt="McCoy IQ dashboard preview"
          className="w-full object-cover object-top"
          style={{ height: "340px", marginTop: "-12px" }}
          loading="lazy"
        />
        {/* Bottom fade clip for "product peek" effect */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, oklch(0.91 0.055 200 / 0.85) 100%)",
          }}
        />
      </div>
    </a>
  );
}

// ─────────────────────────────────────────────
// B2C Card
// ─────────────────────────────────────────────
function B2CCard() {
  return (
    <a
      href="#app"
      data-ocid="b2c.card"
      className="card-lift group relative flex flex-col overflow-hidden rounded-5xl flex-1 min-w-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2"
      style={
        {
          "--tw-ring-color": "oklch(0.55 0.20 285 / 0.5)",
          background:
            "linear-gradient(145deg, oklch(0.19 0.045 280) 0%, oklch(0.165 0.055 290) 50%, oklch(0.14 0.07 305) 100%)",
          boxShadow:
            "0 24px 60px -12px oklch(0.35 0.15 285 / 0.40), 0 8px 20px -4px oklch(0.35 0.15 285 / 0.25)",
          padding: "clamp(32px, 5vw, 52px)",
        } as React.CSSProperties
      }
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background =
          "linear-gradient(145deg, oklch(0.22 0.05 275) 0%, oklch(0.19 0.065 287) 50%, oklch(0.17 0.08 302) 100%)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background =
          "linear-gradient(145deg, oklch(0.19 0.045 280) 0%, oklch(0.165 0.055 290) 50%, oklch(0.14 0.07 305) 100%)";
      }}
    >
      {/* Subtle corner glow */}
      <div
        className="absolute top-0 right-0 w-56 h-56 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.22 285 / 0.20) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />

      {/* Label chip */}
      <div className="inline-flex items-center gap-1.5 mb-5">
        <span
          className="text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full"
          style={{
            background: "oklch(0.55 0.20 285 / 0.25)",
            color: "oklch(0.82 0.12 285)",
          }}
        >
          For Talent
        </span>
      </div>

      {/* Headline */}
      <h3
        className="font-display font-bold leading-tight mb-4"
        style={{
          fontSize: "clamp(1.25rem, 2.2vw, 1.7rem)",
          color: "oklch(0.96 0.01 240)",
        }}
      >
        Job Seekers &amp; Professionals
      </h3>

      <p
        className="text-sm leading-relaxed mb-6"
        style={{ color: "oklch(0.82 0.04 265)" }}
      >
        Find roles that match your actual skills. AI-matched opportunities,
        transparent salaries, and real feedback from hiring teams.
      </p>

      {/* CTA button */}
      <button
        type="button"
        data-ocid="b2c.primary_button"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 mb-8 group-hover:gap-3"
        style={{
          background: "oklch(0.55 0.20 285)",
          color: "oklch(0.98 0.005 220)",
          boxShadow: "0 4px 14px oklch(0.55 0.20 285 / 0.45)",
        }}
      >
        Explore McCoy App
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </button>

      {/* Product preview image — clipped at bottom */}
      <div
        className="relative overflow-hidden rounded-2xl"
        style={{ height: "260px" }}
      >
        <img
          src="/assets/generated/b2c-mobile-preview.dim_600x500.png"
          alt="McCoy App mobile preview"
          className="w-full object-cover object-top"
          style={{ height: "340px", marginTop: "-12px" }}
          loading="lazy"
        />
        {/* Bottom fade clip for "product peek" effect */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, oklch(0.155 0.06 298 / 0.90) 100%)",
          }}
        />
      </div>
    </a>
  );
}

// ─────────────────────────────────────────────
// Hero Section
// ─────────────────────────────────────────────
function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      ref={ref}
      data-ocid="hero.section"
      className="relative flex flex-col items-center justify-center overflow-hidden px-4 py-20 md:py-28"
      style={{
        minHeight: "100svh",
        background:
          "linear-gradient(180deg, oklch(0.99 0.006 220) 0%, oklch(0.97 0.01 220) 100%)",
      }}
    >
      {/* Background mesh / atmospheric gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 10%, oklch(0.86 0.04 210 / 0.35) 0%, transparent 70%)",
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute pointer-events-none"
        aria-hidden="true"
        style={{
          top: "8%",
          left: "12%",
          width: "340px",
          height: "340px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.72 0.14 200 / 0.13) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        aria-hidden="true"
        style={{
          top: "12%",
          right: "8%",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.65 0.18 285 / 0.10) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Content container */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto w-full">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full"
            style={{
              background: "oklch(0.90 0.05 210 / 0.6)",
              color: "oklch(0.32 0.09 215)",
              border: "1px solid oklch(0.80 0.06 210 / 0.5)",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Work, reimagined
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold tracking-tight mb-5"
          style={{
            fontSize: "clamp(2.6rem, 6vw, 5rem)",
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            color: "oklch(0.12 0.025 235)",
          }}
        >
          Where real work meets
          <br />
          <span
            style={{
              color: "oklch(0.44 0.16 250)",
              backgroundImage:
                "linear-gradient(90deg, oklch(0.40 0.14 215) 0%, oklch(0.52 0.18 265) 50%, oklch(0.48 0.20 285) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            real talent.
          </span>
        </motion.h1>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl leading-relaxed mb-12 max-w-xl"
          style={{ color: "oklch(0.45 0.02 235)" }}
        >
          Connecting real business problems with people who can actually solve
          them.
        </motion.p>

        {/* Hero video composition container */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
          style={{ maxWidth: "900px" }}
        >
          {/* Glow halo behind the image frame */}
          <div
            className="animate-glow absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              borderRadius: "44px",
              background:
                "radial-gradient(ellipse 80% 70% at 50% 55%, oklch(0.68 0.16 215 / 0.28) 0%, oklch(0.58 0.18 280 / 0.18) 50%, transparent 80%)",
              filter: "blur(32px)",
              transform: "scale(1.12)",
            }}
          />

          {/* Image frame */}
          <motion.div
            style={{ y: imageY }}
            className="relative overflow-hidden"
          >
            <div
              className="overflow-hidden"
              style={{
                borderRadius: "36px",
                boxShadow:
                  "0 32px 80px -16px oklch(0.35 0.10 240 / 0.22), 0 8px 24px -4px oklch(0.35 0.10 240 / 0.12), inset 0 1px 0 oklch(1 0 0 / 0.6)",
                border: "1px solid oklch(0.88 0.03 220 / 0.8)",
              }}
            >
              <img
                src="/assets/generated/hero-video-composition.dim_1200x700.jpg"
                alt="Diverse professionals connecting on McCoy — recruiters and job seekers in natural video calls"
                className="w-full block"
                style={{ borderRadius: "35px", display: "block" }}
                loading="eager"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <div
          className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
          style={{ border: "1.5px solid oklch(0.72 0.04 230 / 0.5)" }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.6,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="w-1 h-1.5 rounded-full"
            style={{ background: "oklch(0.52 0.08 235)" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Routing / Split Cards Section
// ─────────────────────────────────────────────
function RoutingSection() {
  return (
    <section
      data-ocid="routing.section"
      className="relative px-4 py-20 md:py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.97 0.01 220) 0%, oklch(0.95 0.015 218) 100%)",
      }}
    >
      {/* Background subtle pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle, oklch(0.55 0.10 215 / 0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "oklch(0.55 0.08 230)" }}
          >
            Choose your path
          </p>
          <h2
            className="font-display font-bold tracking-tight"
            style={{
              fontSize: "clamp(1.9rem, 4vw, 3.2rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "oklch(0.12 0.025 235)",
            }}
          >
            Discover how McCoy works for you.
          </h2>
        </motion.div>

        {/* Cards + animated divider */}
        <div className="flex flex-col lg:flex-row gap-5 lg:gap-0 items-stretch">
          {/* B2B card */}
          <motion.div
            initial={{ opacity: 0, x: -24, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-1 min-w-0"
          >
            <B2BCard />
          </motion.div>

          {/* Animated divider (desktop only) */}
          <AnimatedDivider />

          {/* B2C card */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-1 min-w-0"
          >
            <B2CCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(window.location.hostname);
  return (
    <footer
      className="py-8 px-4 text-center text-sm"
      style={{
        background: "oklch(0.12 0.025 235)",
        color: "oklch(0.60 0.02 230)",
        borderTop: "1px solid oklch(1 0 0 / 0.06)",
      }}
    >
      <p>
        © {year}.{" "}
        <span style={{ color: "oklch(0.72 0.04 230)" }}>
          Built with ❤ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors duration-200"
            style={{ color: "oklch(0.72 0.10 210)" }}
          >
            caffeine.ai
          </a>
        </span>
      </p>
    </footer>
  );
}

// ─────────────────────────────────────────────
// App root
// ─────────────────────────────────────────────
export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <HeroSection />
        <RoutingSection />
      </main>
      <Footer />
    </div>
  );
}
