import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  ExternalLink,
  Layers,
  MapPin,
  Palette,
  Smartphone,
  Star,
  Store,
  Type,
  User,
} from "lucide-react";
import type {
  PortfolioArtifact,
  PortfolioMeta,
  ScenarioStep,
} from "../types/portfolio";
import { ArtifactCard } from "./ArtifactCard";

interface PrototypeSectionProps {
  meta: PortfolioMeta;
  artifacts: PortfolioArtifact[];
  scenarioSteps: ScenarioStep[];
  onEditResource: (artifactId: number) => void;
}

const COLOR_SCALES = [
  {
    name: "Primary",
    desc: "Espresso — Aksi utama Pembeli & identitas merek",
    swatches: [
      { step: "50", hex: "#F6EEE7" },
      { step: "100", hex: "#E8D5C4" },
      { step: "200", hex: "#D4B598" },
      { step: "300", hex: "#B88B64" },
      { step: "400", hex: "#8A5A3B" },
      { step: "500", hex: "#6F452B" },
      { step: "600", hex: "#543320" },
      { step: "700", hex: "#3A2316" },
      { step: "800", hex: "#22130C" },
    ],
  },
  {
    name: "Secondary",
    desc: "Golden Caramel — Aksi utama Penjual, peringkat & sorotan",
    swatches: [
      { step: "50", hex: "#FFF6DF" },
      { step: "100", hex: "#FDE7B3" },
      { step: "200", hex: "#F9D37B" },
      { step: "300", hex: "#F2BC48" },
      { step: "400", hex: "#E6A520" },
      { step: "500", hex: "#C4880F" },
      { step: "600", hex: "#946308" },
      { step: "700", hex: "#654305" },
    ],
  },
  {
    name: "Success",
    desc: "Matcha — Status lapak Buka & verifikasi Check-in",
    swatches: [
      { step: "50", hex: "#DDF3E4" },
      { step: "500", hex: "#1B7F45" },
      { step: "700", hex: "#114D2C" },
    ],
  },
  {
    name: "Danger",
    desc: "Berry — Status Tutup, peringatan & konfirmasi hapus",
    swatches: [
      { step: "50", hex: "#FDE4E1" },
      { step: "500", hex: "#B52A1F" },
      { step: "700", hex: "#8F2018" },
    ],
  },
  {
    name: "Neutral",
    desc: "Warm Cream & Coffee Ink — Kanvas, border & tipografi",
    swatches: [
      { step: "Bg", hex: "#F8F5F2" },
      { step: "Border", hex: "#E9E4DF" },
      { step: "Strong", hex: "#CFC7BF" },
      { step: "Muted", hex: "#6B625B" },
      { step: "Body", hex: "#4A433E" },
      { step: "Ink", hex: "#14110F" },
    ],
  },
];

export function PrototypeSection({
  meta,
  artifacts,
  scenarioSteps,
  onEditResource,
}: PrototypeSectionProps) {
  const [flowGroup, setFlowGroup] = useState<"pembeli" | "penjual">("pembeli");
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const filteredSteps = scenarioSteps.filter((s) => s.flow_group === flowGroup);
  const currentStep = filteredSteps[activeStepIdx] || filteredSteps[0];

  const handleFlowSwitch = (next: "pembeli" | "penjual") => {
    setFlowGroup(next);
    setActiveStepIdx(0);
  };

  return (
    <section
      id="prototype"
      className="py-20 sm:py-24 text-white relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #22130C 0%, #3A2316 55%, #22130C 100%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="kl-section-title-dark mb-4">4. Prototype</h2>
          <p className="mx-auto max-w-3xl text-base sm:text-lg text-[#E8D5C4]">
            Pengembangan desain mulai dari User Flow, Information Architecture, Kopi Link
            Design System (UI Kit), hingga{" "}
            <span className="font-semibold text-[#FDE7B3]">
              High-Fidelity Prototype 67 layar interaktif
            </span>{" "}
            yang mencakup alur Onboarding, Autentikasi, Beranda & Peta Pembeli, Detail
            Penjual, Check-in Lokasi, hingga Dashboard & Komunitas Penjual.
          </p>
        </motion.div>

        {/* Live Interactive Kopi Link Design System Preview (Extracted from Figma 2MlW6agivki54PGkBCuqyu) */}
        <div className="mb-14 rounded-3xl border border-[#E8D5C4]/15 bg-[#F8F5F2] p-6 sm:p-9 text-[#14110F] shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9E4DF] pb-5 mb-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EEE7] border border-[#E8D5C4] px-3 py-1 font-[Poppins] text-[11px] font-bold uppercase tracking-wider text-[#6F452B] mb-2">
                <Palette className="h-3.5 w-3.5" />
                UI Kit · Diambil Langsung dari Figma PROTOTYPE
              </span>
              <h3 className="font-[Poppins] text-2xl sm:text-3xl font-extrabold text-[#3A2316]">
                Kopi Link Design System
              </h3>
            </div>
            <a
              href={meta.figma_design_url}
              target="_blank"
              rel="noopener noreferrer"
              className="kl-btn-primary !py-2.5 !px-4 !text-xs"
            >
              Lihat UI Kit di Figma
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* 5 Color Scales */}
          <div className="space-y-4 mb-8">
            {COLOR_SCALES.map((scale) => (
              <div key={scale.name}>
                <div className="flex flex-wrap items-baseline gap-2 mb-2">
                  <span className="font-[Poppins] text-sm font-bold text-[#3A2316]">
                    {scale.name}
                  </span>
                  <span className="text-xs text-[#6B625B]">{scale.desc}</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-2">
                  {scale.swatches.map((sw) => (
                    <div
                      key={`${scale.name}-${sw.step}`}
                      className="rounded-xl border border-[#E9E4DF] bg-white p-1.5 shadow-xs"
                    >
                      <div
                        className="h-9 w-full rounded-lg border border-black/5 mb-1.5"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <p className="font-[Poppins] text-[10px] font-bold text-[#3A2316] leading-tight">
                        {sw.step}
                      </p>
                      <p className="font-mono text-[10px] text-[#6B625B]">{sw.hex}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Typography + Live Figma Components Mirror */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Typography Card */}
            <div className="rounded-2xl border border-[#E9E4DF] bg-white p-5">
              <div className="flex items-center gap-2 mb-4">
                <Type className="h-4 w-4 text-[#6F452B]" />
                <h4 className="font-[Poppins] text-sm font-bold text-[#3A2316]">
                  Typography (Poppins + Inter)
                </h4>
              </div>
              <div className="space-y-2.5">
                <p className="font-[Poppins] text-[28px] font-extrabold text-[#14110F] leading-none">
                  Heading 1 · 32
                </p>
                <p className="font-[Poppins] text-[21px] font-bold text-[#3A2316] leading-tight">
                  Heading 2 · 24
                </p>
                <p className="font-[Poppins] text-[16px] font-bold text-[#543320]">
                  Heading 3 · 18
                </p>
                <p className="font-[Inter] text-[15px] text-[#4A433E]">
                  Body 15 — Informasi lapak & ulasan
                </p>
                <p className="font-[Inter] text-[13px] text-[#6B625B]">
                  Caption 12 — Jarak 777 m · ★ 5,0 · QRIS
                </p>
              </div>
            </div>

            {/* Buttons & Status Chips Card */}
            <div className="rounded-2xl border border-[#E9E4DF] bg-white p-5">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="h-4 w-4 text-[#6F452B]" />
                <h4 className="font-[Poppins] text-sm font-bold text-[#3A2316]">
                  Buttons, Status & Stat Chips
                </h4>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="rounded-lg bg-[#6F452B] px-3.5 py-1.5 font-[Poppins] text-xs font-bold text-white">
                  Login
                </span>
                <span className="rounded-lg bg-[#E6A520] px-3.5 py-1.5 font-[Poppins] text-xs font-bold text-[#22130C]">
                  Simpan menu
                </span>
                <span className="rounded-lg bg-[#B52A1F] px-3.5 py-1.5 font-[Poppins] text-xs font-bold text-white">
                  Hapus
                </span>
                <span className="rounded-lg border border-[#CFC7BF] bg-white px-3.5 py-1.5 font-[Poppins] text-xs font-semibold text-[#3A2316]">
                  Batal
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="rounded-full bg-[#DDF3E4] px-2.5 py-0.5 text-[11px] font-bold text-[#114D2C]">
                  Buka
                </span>
                <span className="rounded-full bg-[#FDE4E1] px-2.5 py-0.5 text-[11px] font-bold text-[#8F2018]">
                  Tutup
                </span>
                <span className="rounded-full bg-[#FFF6DF] px-2.5 py-0.5 text-[11px] font-bold text-[#654305]">
                  Pindah
                </span>
                <span className="rounded-full bg-[#FDE7B3] px-2.5 py-0.5 text-[11px] font-bold text-[#654305]">
                  Baru
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { val: "120", lbl: "Ulasan" },
                  { val: "#1", lbl: "Peringkat" },
                  { val: "3", lbl: "Menu" },
                ].map((stat) => (
                  <div
                    key={stat.lbl}
                    className="rounded-xl border border-[#E9E4DF] bg-[#F8F5F2] py-2"
                  >
                    <p className="font-[Poppins] text-base font-extrabold text-[#14110F]">
                      {stat.val}
                    </p>
                    <p className="text-[11px] text-[#6B625B]">{stat.lbl}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Seller Card Component Preview */}
            <div className="rounded-2xl border border-[#E9E4DF] bg-white p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Store className="h-4 w-4 text-[#6F452B]" />
                  <h4 className="font-[Poppins] text-sm font-bold text-[#3A2316]">
                    Kartu Penjual (Live Spec)
                  </h4>
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl border border-[#E9E4DF] bg-[#F8F5F2] p-3">
                    <div>
                      <p className="font-[Poppins] text-sm font-bold text-[#14110F]">
                        More Coffee
                      </p>
                      <p className="flex items-center gap-1 text-xs text-[#6B625B]">
                        <Star className="h-3 w-3 fill-[#E6A520] text-[#E6A520]" />
                        5,0 · 777 m dari lokasimu
                      </p>
                    </div>
                    <span className="rounded-full bg-[#DDF3E4] px-2.5 py-0.5 text-[11px] font-bold text-[#114D2C]">
                      Buka
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#E9E4DF] bg-[#F8F5F2] p-3">
                    <div>
                      <p className="font-[Poppins] text-sm font-bold text-[#14110F]">
                        Aruna Coffee
                      </p>
                      <p className="flex items-center gap-1 text-xs text-[#6B625B]">
                        <Star className="h-3 w-3 fill-[#E6A520] text-[#E6A520]" />
                        4,8 · 500 m dari lokasimu
                      </p>
                    </div>
                    <span className="rounded-full bg-[#FDE4E1] px-2.5 py-0.5 text-[11px] font-bold text-[#8F2018]">
                      Tutup
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#6F452B] px-3.5 py-2 text-xs font-semibold text-white">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#FDE7B3]" />
                  Depan Gacoan
                </span>
                <span className="inline-flex items-center gap-1 text-[#FDE7B3]">
                  <Check className="h-3.5 w-3.5" />
                  QRIS & Tunai
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Skenario Utama Walkthrough (Panduan UAS Section B.5 — Real Extracted SVG Screens!) */}
        <div className="mb-14 rounded-3xl border border-[#E8D5C4]/15 bg-[#2B1910] p-6 sm:p-9 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6A520]/20 px-3 py-1 font-[Poppins] text-xs font-bold text-[#FDE7B3] mb-2">
                <Smartphone className="h-3.5 w-3.5" />
                Skenario Utama & Keputusan Desain
              </span>
              <h3 className="font-[Poppins] text-2xl font-extrabold text-white">
                Urutan Layar End-to-End
              </h3>
            </div>

            {/* Dual-role toggle */}
            <div className="inline-flex rounded-full bg-[#1B100A] p-1 border border-[#E8D5C4]/15">
              <button
                type="button"
                onClick={() => handleFlowSwitch("pembeli")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-[Poppins] text-xs font-bold transition-all cursor-pointer ${
                  flowGroup === "pembeli"
                    ? "bg-[#6F452B] text-white"
                    : "text-[#E8D5C4] hover:text-white"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                Alur Pembeli (6 Layar)
              </button>
              <button
                type="button"
                onClick={() => handleFlowSwitch("penjual")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-[Poppins] text-xs font-bold transition-all cursor-pointer ${
                  flowGroup === "penjual"
                    ? "bg-[#E6A520] text-[#22130C]"
                    : "text-[#E8D5C4] hover:text-white"
                }`}
              >
                <Store className="h-3.5 w-3.5" />
                Alur Penjual (4 Layar)
              </button>
            </div>
          </div>

          {currentStep && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Step selector list */}
              <div className="lg:col-span-5 space-y-2.5">
                {filteredSteps.map((step, idx) => {
                  const active = idx === activeStepIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        active
                          ? "border-[#E6A520] bg-[#3A2316] shadow-lg"
                          : "border-[#E8D5C4]/10 bg-[#1F120B]/70 hover:border-[#E8D5C4]/30"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-[Poppins] text-xs font-extrabold ${
                            active
                              ? "bg-[#E6A520] text-[#22130C]"
                              : "bg-white/10 text-[#FDE7B3]"
                          }`}
                        >
                          {step.step_number}
                        </span>
                        <span className="font-[Poppins] text-sm font-bold text-white">
                          {step.screen_title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active phone screen + design decision explanation */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-6 flex justify-center">
                  <div className="kl-phone-frame w-[235px] sm:w-[250px] bg-[#F8F5F2]">
                    <img
                      src={currentStep.screen_image_url}
                      alt={currentStep.screen_title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="sm:col-span-6 space-y-4">
                  <span className="inline-block rounded-full bg-[#E6A520]/20 px-3 py-1 font-[Poppins] text-xs font-bold text-[#FDE7B3]">
                    Langkah {currentStep.step_number} ·{" "}
                    {flowGroup === "pembeli" ? "Pembeli" : "Penjual"}
                  </span>
                  <h4 className="font-[Poppins] text-2xl font-extrabold text-white">
                    {currentStep.screen_title}
                  </h4>
                  <div className="rounded-2xl border border-[#E8D5C4]/15 bg-[#1B100A] p-4">
                    <p className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#FDE7B3] mb-1">
                      Aksi Pengguna
                    </p>
                    <p className="text-sm text-[#E8D5C4] leading-relaxed">
                      {currentStep.user_action}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E6A520]/30 bg-[#3A2316]/80 p-4">
                    <p className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#E6A520] mb-1">
                      Alasan Keputusan Desain
                    </p>
                    <p className="text-sm text-white leading-relaxed">
                      {currentStep.design_rationale}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Flow / IA / UI Kit Artifact Cards */}
        <div className="space-y-8 mb-14">
          {artifacts.map((artifact) => (
            <ArtifactCard
              key={artifact.id}
              artifact={artifact}
              dark
              onEditResource={onEditResource}
            />
          ))}
        </div>

        {/* Gonceng-style Main Interactive Figma Prototype Embed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl overflow-hidden border border-[#E8D5C4]/20 bg-[#14110F] shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/10">
            <div>
              <h3 className="font-[Poppins] text-lg font-bold text-white">
                Interactive High-Fidelity Prototype — Figma
              </h3>
              <p className="text-xs text-[#E8D5C4]/75">
                Tersambung langsung ke file Figma PROTOTYPE Kopi Link Anda
              </p>
            </div>
            <a
              href={meta.figma_prototype_url}
              target="_blank"
              rel="noopener noreferrer"
              className="kl-btn-secondary !py-2 !px-4 !text-xs"
            >
              Buka di Figma (Full Screen)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <iframe
            title="Kopi Link Interactive Figma Prototype"
            src={meta.figma_prototype_embed_url}
            className="w-full h-[460px] sm:h-[620px] border-0"
            allowFullScreen
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
