import { motion } from "framer-motion";
import { CheckCircle2, Sparkles, Vote } from "lucide-react";
import type { IdeateItem, PortfolioArtifact } from "../types/portfolio";
import { ArtifactCard } from "./ArtifactCard";

interface IdeateSectionProps {
  items: IdeateItem[];
  artifacts: PortfolioArtifact[];
  onEditResource: (artifactId: number) => void;
}

export function IdeateSection({
  items,
  artifacts,
  onEditResource,
}: IdeateSectionProps) {
  const dotVoting = items.filter((i) => i.kind === "dot_voting");
  const decisions = items.filter((i) => i.kind === "decision");
  const maxVotes = Math.max(...dotVoting.map((d) => d.votes), 1);

  return (
    <section id="ideate" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="kl-section-title mb-4">3. Ideate</h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#6B625B]">
            Tahap eksplorasi dan seleksi solusi dari pertanyaan How Might We melalui sesi
            brainstorming, Crazy 8’s, sketsa low-fidelity, dan pemeringkatan ide dengan
            metode dot voting bersama tim.
          </p>
        </motion.div>

        {/* Dot Voting + Alasan Pemilihan Ide (Panduan UAS Section B.4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="kl-card p-7 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF6DF] text-[#946308]">
                <Vote className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316]">
                  Hasil Dot Voting & Prioritas Solusi
                </h3>
                <p className="text-xs text-[#6B625B]">
                  Pemilihan fitur berdasarkan keterkaitan langsung terhadap HMW 01–03
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {dotVoting.map((idea) => {
                const widthPct = Math.round((idea.votes / maxVotes) * 100);
                return (
                  <div
                    key={idea.id}
                    className="rounded-xl border border-[#E9E4DF] bg-[#F8F5F2]/80 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#6F452B] px-2 py-0.5 font-[Poppins] text-[11px] font-bold text-white">
                          {idea.code}
                        </span>
                        <span className="rounded-full bg-[#E8D5C4]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#543320]">
                          {idea.linked_hmw}
                        </span>
                      </div>
                      <span className="font-[Poppins] text-xs font-extrabold text-[#946308]">
                        {idea.votes} Suara
                      </span>
                    </div>
                    <h4 className="font-[Poppins] text-sm sm:text-base font-bold text-[#14110F] mb-1">
                      {idea.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4A433E] mb-3">
                      {idea.description}
                    </p>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#E9E4DF]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#6F452B] to-[#E6A520]"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="kl-card p-7 sm:p-8 lg:col-span-5 flex flex-col justify-between bg-gradient-to-b from-white to-[#F6EEE7]/50"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DDF3E4] text-[#114D2C]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316]">
                    Alasan Pemilihan Ide
                  </h3>
                  <p className="text-xs text-[#6B625B]">
                    Rasionalisasi hasil diskusi kelompok
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {decisions.map((dec) => (
                  <div
                    key={dec.id}
                    className="rounded-2xl border border-[#E8D5C4] bg-white p-5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="h-4 w-4 text-[#1B7F45]" />
                      <span className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#6F452B]">
                        {dec.code} · {dec.linked_hmw}
                      </span>
                    </div>
                    <h4 className="font-[Poppins] text-base font-bold text-[#3A2316] mb-1.5">
                      {dec.title}
                    </h4>
                    <p className="text-sm text-[#4A433E] leading-relaxed">
                      {dec.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#3A2316] p-5 text-[#F6EEE7]">
              <p className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#FDE7B3] mb-1">
                Transisi ke Fase Prototype
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#E8D5C4]">
                Kelima fitur terpilih disusun ke dalam User Flow dual-peran (Pembeli &
                Penjual) dan dibangun secara sistematis menggunakan Kopi Link Design
                System.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Ideate Artifacts (Crazy 8's & Low-Fi Sketches — matching Gonceng stacked cards) */}
        <div className="space-y-8">
          {artifacts.map((artifact) => (
            <ArtifactCard
              key={artifact.id}
              artifact={artifact}
              onEditResource={onEditResource}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
