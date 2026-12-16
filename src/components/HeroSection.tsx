import { motion } from "framer-motion";
import { ArrowDownRight, ExternalLink, Sparkles } from "lucide-react";
import type { PortfolioMeta } from "../types/portfolio";
import { KopiLinkLogo } from "./KopiLinkLogo";

interface HeroSectionProps {
  meta: PortfolioMeta;
}

const SHOWCASE_SCREENS = [
  { src: "/screens/01-onboarding.svg", label: "Onboarding" },
  { src: "/screens/07-beranda-pembeli.svg", label: "Beranda Pembeli" },
  { src: "/screens/11-detail-penjual.svg", label: "Detail Penjual" },
  { src: "/screens/25-dashboard-penjual.svg", label: "Dashboard Penjual" },
];

export function HeroSection({ meta }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 text-white flex flex-col justify-center"
      style={{
        background:
          "linear-gradient(145deg, #22130C 0%, #3A2316 52%, #543320 100%)",
      }}
    >
      {/* Ambient Kopi Link warm glow orbs */}
      <motion.div
        animate={{ y: [0, -18, 0], opacity: [0.16, 0.28, 0.16] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -right-24 h-[460px] w-[460px] rounded-full bg-[#E6A520] blur-[110px]"
      />
      <motion.div
        animate={{ y: [0, 24, 0], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute bottom-10 -left-24 h-[360px] w-[360px] rounded-full bg-[#B88B64] blur-[90px]"
      />

      {/* Subtle architectural grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(248,245,242,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(248,245,242,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FDE7B3]/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FDE7B3] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E6A520]" />
            <span>{meta.course_name} · {meta.institution}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6"
          >
            <KopiLinkLogo variant="light" logoUrl={meta.hero_logo_url} size="lg" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mb-4 font-[Poppins] text-2xl sm:text-4xl font-extrabold text-white leading-tight"
          >
            {meta.hero_tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mx-auto mb-9 max-w-2xl text-base sm:text-lg text-[#E8D5C4] leading-relaxed"
          >
            {meta.hero_subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a href="#prototype" className="kl-btn-secondary min-w-[190px]">
              <span>{meta.hero_cta_primary}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={meta.hero_figma_url}
              target="_blank"
              rel="noopener noreferrer"
              className="kl-btn-glass min-w-[190px]"
            >
              <span>{meta.hero_cta_secondary}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Gonceng-style 4-Phone Mobile Showcase using real Kopi Link Figma SVG screens */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 max-w-5xl mx-auto"
        >
          {SHOWCASE_SCREENS.map((screen, idx) => (
            <motion.div
              key={screen.src}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className={`flex flex-col items-center ${idx % 2 === 1 ? "lg:mt-6" : ""}`}
            >
              <div className="kl-phone-frame w-full max-w-[235px] bg-[#F8F5F2]">
                <img
                  src={screen.src}
                  alt={screen.label}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <span className="mt-3 rounded-full border border-[#E8D5C4]/20 bg-white/10 px-3 py-1 font-[Poppins] text-xs font-semibold text-[#FDE7B3]">
                {screen.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
