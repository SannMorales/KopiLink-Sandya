import { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Grid2X2,
  HelpCircle,
  Map,
  Scale,
  Target,
  UserRound,
} from "lucide-react";
import type { DefineItem, Persona, PortfolioArtifact } from "../types/portfolio";
import { ArtifactCard } from "./ArtifactCard";

interface DefineSectionProps {
  items: DefineItem[];
  personas: Persona[];
  artifacts: PortfolioArtifact[];
  onEditResource: (artifactId: number) => void;
}

type ResearchTab = "affinity" | "persona" | "journey" | "competitor";

export function DefineSection({
  items,
  personas,
  artifacts,
  onEditResource,
}: DefineSectionProps) {
  const [activeTab, setActiveTab] = useState<ResearchTab>("persona");

  const problemStatements = items.filter((i) => i.kind === "problem_statement");
  const hmws = items.filter((i) => i.kind === "hmw");
  const priorities = items.filter((i) => i.kind === "priority");
  const affinities = items.filter((i) => i.kind === "affinity");
  const journeys = items.filter((i) => i.kind === "journey");
  const competitors = items.filter((i) => i.kind === "competitor");

  const tabs: { key: ResearchTab; label: string; icon: typeof UserRound }[] = [
    { key: "persona", label: "User Persona", icon: UserRound },
    { key: "affinity", label: "Affinity Mapping", icon: Grid2X2 },
    { key: "journey", label: "Customer Journey Map", icon: Map },
    { key: "competitor", label: "Competitor Analysis", icon: Scale },
  ];

  return (
    <section
      id="define"
      className="py-20 sm:py-24 bg-[#F6EEE7]/80 border-y border-[#E9E4DF]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="kl-section-title mb-4">2. Define</h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#6B625B]">
            Temuan lapangan dari fase Empathize disintesis melalui Affinity Mapping, User
            Persona, Customer Journey Map, dan Competitor Analysis untuk merumuskan
            masalah prioritas serta pertanyaan How Might We (HMW).
          </p>
        </motion.div>

        {/* Interactive Research Synthesis Tabs (Panduan UAS Section B.3) */}
        <div className="mb-10">
          <div className="flex flex-wrap justify-center gap-2.5 mb-7">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-[Poppins] text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#6F452B] text-white shadow-md"
                      : "bg-white text-[#4A433E] border border-[#E9E4DF] hover:border-[#B88B64]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === "persona" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {personas.map((p) => (
                <div key={p.id} className="kl-card p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`rounded-full px-3 py-1 font-[Poppins] text-xs font-bold ${
                          p.role_type === "Pembeli"
                            ? "bg-[#F6EEE7] text-[#6F452B]"
                            : "bg-[#FFF6DF] text-[#946308]"
                        }`}
                      >
                        {p.role_type}
                      </span>
                      <span className="text-[11px] font-medium text-[#6B625B]">
                        {p.location_hours}
                      </span>
                    </div>
                    <h3 className="font-[Poppins] text-lg font-bold text-[#3A2316]">
                      {p.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#8A5A3B] mb-2">
                      {p.label} · {p.demographics}
                    </p>
                    <p className="text-sm text-[#4A433E] mb-4">{p.bio}</p>

                    <div className="space-y-3 border-t border-[#E9E4DF] pt-4 text-xs">
                      <div>
                        <p className="font-[Poppins] font-bold text-[#1B7F45] mb-0.5">
                          Goals
                        </p>
                        <p className="text-[#4A433E]">{p.goals}</p>
                      </div>
                      <div>
                        <p className="font-[Poppins] font-bold text-[#B52A1F] mb-0.5">
                          Pain Points
                        </p>
                        <p className="text-[#4A433E]">{p.pain_points}</p>
                      </div>
                      <div>
                        <p className="font-[Poppins] font-bold text-[#6F452B] mb-0.5">
                          Kebutuhan Utama
                        </p>
                        <p className="text-[#4A433E]">{p.key_needs}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "affinity" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {affinities.map((item) => (
                <div key={item.id} className="kl-card p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="rounded-full bg-[#FFF6DF] px-3 py-1 font-[Poppins] text-xs font-bold text-[#654305]">
                      {item.code}
                    </span>
                    <span className="text-xs font-semibold text-[#6B625B]">
                      {item.meta_info}
                    </span>
                  </div>
                  <h4 className="font-[Poppins] text-base font-bold text-[#3A2316] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#4A433E]">{item.description}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "journey" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {journeys.map((j, idx) => (
                <div key={j.id} className="kl-card p-6 relative">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#6F452B] font-[Poppins] text-xs font-bold text-white mb-3">
                    {idx + 1}
                  </span>
                  <p className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#946308] mb-1">
                    {j.code}
                  </p>
                  <h4 className="font-[Poppins] text-base font-bold text-[#3A2316] mb-2">
                    {j.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A433E] mb-3">
                    {j.description}
                  </p>
                  <div className="rounded-xl bg-[#DDF3E4]/70 px-3 py-2 text-xs font-semibold text-[#114D2C]">
                    {j.meta_info}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "competitor" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {competitors.map((c) => (
                <div key={c.id} className="kl-card p-6 flex flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-[#F6EEE7] px-3 py-1 font-[Poppins] text-xs font-bold text-[#6F452B] mb-3">
                      {c.code}
                    </span>
                    <h4 className="font-[Poppins] text-lg font-bold text-[#3A2316] mb-2">
                      {c.title}
                    </h4>
                    <p className="text-sm text-[#4A433E] mb-4">{c.description}</p>
                  </div>
                  <div className="rounded-xl border border-[#FDE7B3] bg-[#FFF6DF] px-3.5 py-2.5 text-xs font-bold text-[#654305]">
                    {c.meta_info}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Define Artifacts (Affinity/Persona/CJM Figma or Image Upload) */}
        {artifacts.length > 0 && (
          <div className="space-y-6 mb-10">
            {artifacts.map((artifact) => (
              <ArtifactCard
                key={artifact.id}
                artifact={artifact}
                onEditResource={onEditResource}
              />
            ))}
          </div>
        )}

        {/* Gonceng 2-Column Problem Statement & HMW */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="kl-card p-7 sm:p-8"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <Target className="h-5 w-5 text-[#B52A1F]" />
              <h3 className="font-[Poppins] text-sm font-extrabold uppercase tracking-wider text-[#6F452B]">
                Problem Statement (Rumusan Masalah)
              </h3>
            </div>
            <div className="space-y-4">
              {problemStatements.map((ps) => (
                <div
                  key={ps.id}
                  className="rounded-xl border border-[#E9E4DF] bg-[#F8F5F2] p-4"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-[Poppins] text-xs font-bold text-[#6F452B]">
                      {ps.code} · {ps.title}
                    </span>
                    <span className="rounded-full bg-[#FDE4E1] px-2.5 py-0.5 text-[10px] font-bold text-[#8F2018]">
                      {ps.meta_info}
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] font-medium text-[#14110F] leading-relaxed">
                    “{ps.description}”
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="kl-card p-7 sm:p-8"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <HelpCircle className="h-5 w-5 text-[#E6A520]" />
              <h3 className="font-[Poppins] text-sm font-extrabold uppercase tracking-wider text-[#6F452B]">
                How Might We (HMW)
              </h3>
            </div>
            <div className="space-y-4">
              {hmws.map((hmw, idx) => (
                <div
                  key={hmw.id}
                  className="rounded-xl border border-[#FDE7B3] bg-[#FFF6DF]/55 p-4"
                >
                  <p className="font-[Poppins] text-xs font-bold text-[#946308] mb-1">
                    {idx + 1}. {hmw.title}
                  </p>
                  <p className="text-sm font-medium text-[#3A2316] mb-1.5">
                    {hmw.description}
                  </p>
                  <p className="text-xs text-[#6B625B]">{hmw.meta_info}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Gonceng Full-Width Prioritas Masalah Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="kl-card p-7 sm:p-8"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <Compass className="h-5 w-5 text-[#6F452B]" />
            <h3 className="font-[Poppins] text-sm font-extrabold uppercase tracking-wider text-[#6F452B]">
              Prioritas Masalah & Alasan Pemilihan
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[#4A433E] mb-6">
            Kami memprioritaskan masalah dengan dampak pengguna tertinggi (High Impact) yang
            langsung mengatasi friksi pencarian lokasi serta kendala operasional harian
            penjual kopi keliling:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {priorities.map((pr) => (
              <div
                key={pr.id}
                className="rounded-2xl border border-[#E9E4DF] bg-[#F8F5F2] p-5"
              >
                <span className="inline-block rounded-full bg-[#6F452B] px-3 py-0.5 font-[Poppins] text-[11px] font-bold text-white mb-2.5">
                  {pr.code}
                </span>
                <h4 className="font-[Poppins] text-base font-bold text-[#3A2316] mb-1.5">
                  {pr.title}
                </h4>
                <p className="text-sm text-[#4A433E] mb-3">{pr.description}</p>
                <p className="text-xs font-semibold text-[#1B7F45]">{pr.meta_info}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
